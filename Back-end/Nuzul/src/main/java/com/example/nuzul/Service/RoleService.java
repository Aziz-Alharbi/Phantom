package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.RoleCreateDTO;
import com.example.nuzul.Model.Hotel;
import com.example.nuzul.Model.Navigation;
import com.example.nuzul.Model.Role;
import com.example.nuzul.Model.User;
import com.example.nuzul.Repository.HotelRepository;
import com.example.nuzul.Repository.NavigationRepository;
import com.example.nuzul.Repository.RoleRepository;
import com.example.nuzul.Repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class RoleService {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final HotelRepository hotelRepository;
    private final NavigationRepository navigationRepository;

    public List<Role> getAll (){
        return roleRepository.findAll();
    }

    public Role getRole (Long id){
        Role rolePermission = roleRepository.findRoleById(id);

        if (rolePermission == null){
            throw new ApiException("Role not found !");
        }

        return rolePermission;

    }


    public void addRole(RoleCreateDTO dto, Long ownerId) {

        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new ApiException("Owner not found"));

        if (!"OWNER".equals(owner.getRole().getName()) && !Boolean.TRUE.equals(owner.getIsAdmin())) {
            throw new ApiException("Only OWNER or ADMIN can create roles");
        }

        Hotel hotel = hotelRepository.findByOwner_Id(ownerId);
        if (hotel == null) throw new ApiException("Hotel not found for this owner");

        Role role = new Role();
        role.setName(dto.getName());
        role.setDescription(dto.getDescription());
        role.setIsGlobal(false);
        role.setHotel(hotel);

        // permissions = صفحات
        Set<Navigation> perms = new HashSet<>(navigationRepository.findAllById(dto.getNavigationIds()));
        if (perms.size() != dto.getNavigationIds().size()) {
            throw new ApiException("Some permissions not found");
        }
        role.setNavigations(perms);

        roleRepository.save(role);
    }

    public void update(Long roleId, RoleCreateDTO dto, Long ownerId) {

        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new ApiException("Owner not found"));

        if (!"OWNER".equals(owner.getRole().getName()) && !Boolean.TRUE.equals(owner.getIsAdmin()))
            throw new ApiException("Only OWNER or ADMIN can update roles");

        Hotel hotel = hotelRepository.findByOwner_Id(ownerId);
        if (hotel == null) throw new ApiException("Hotel not found for this owner");

        Role role = roleRepository.findById(roleId)
                .orElseThrow(() -> new ApiException("Role not found"));

        if (Boolean.TRUE.equals(role.getIsGlobal()))
            throw new ApiException("Global role cannot be updated");

        if (role.getHotel() == null || !role.getHotel().getId().equals(hotel.getId()))
            throw new ApiException("Role does not belong to this hotel");

        role.setName(dto.getName());
        role.setDescription(dto.getDescription());

        Set<Navigation> perms = new HashSet<>(navigationRepository.findAllById(dto.getNavigationIds()));
        if (perms.size() != dto.getNavigationIds().size())
            throw new ApiException("Some permissions not found");

        role.setNavigations(perms);

        roleRepository.save(role);
    }


    @Transactional
    public void deleteRole(Long id, Long ownerId){

        Role role = roleRepository.findRoleById(id);


        if (role == null){
            throw new ApiException("Role not found !");
        }

        User owner = userRepository.findById(ownerId)
                .orElseThrow(() -> new ApiException("Owner not found"));

        if (!"OWNER".equals(owner.getRole().getName()) && !Boolean.TRUE.equals(owner.getIsAdmin()))
            throw new ApiException("Only OWNER or ADMIN can delete roles");

        Hotel hotel = hotelRepository.findByOwner_Id(ownerId);
        if (hotel == null) throw new ApiException("Hotel not found for this owner");


        if (Boolean.TRUE.equals(role.getIsGlobal()))
            throw new ApiException("Global role cannot be deleted");

        if (role.getHotel() == null || !role.getHotel().getId().equals(hotel.getId()))
            throw new ApiException("Role does not belong to this hotel");

        role.getNavigations().clear();
     //   roleRepository.save(role); // أو roleRepository.flush()
        roleRepository.flush();
        roleRepository.delete(role);
    }



}