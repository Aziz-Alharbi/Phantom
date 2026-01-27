package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.MaintenanceDTO;
import com.example.nuzul.Model.Maintenance;
import com.example.nuzul.Repository.MaintenanceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MaintenanceService {

    private final MaintenanceRepository maintenanceRepository;


    public List<Maintenance> getAll (){
        return maintenanceRepository.findAll();
    }

    public Maintenance getMaintenance (Integer id){
        Maintenance maintenance = maintenanceRepository.findMaintenanceById(id);

        if (maintenance == null){
            throw new ApiException("Maintenance not found !");
        }

        return maintenance;

    }

    public void add(MaintenanceDTO maintenanceDTO) {
        Maintenance maintenance = new Maintenance();
        // set DTO values
        maintenance.setTitle(maintenanceDTO.getTitle());
        maintenance.setDescription(maintenanceDTO.getDescription());
        maintenance.setLocation(maintenanceDTO.getLocation());
        maintenance.setPriority(maintenanceDTO.getPriority());
        maintenance.setAssignedStaffId((maintenanceDTO.getAssignedStaffId()));
        maintenance.setReportedBy((maintenanceDTO.getReportedBy()));
        maintenance.setCategory((maintenanceDTO.getCategory()));
        maintenance.setAttachmentUrl((maintenanceDTO.getAttachmentUrl()));

        maintenanceRepository.save(maintenance);
    }

    public void updateMaintenance(MaintenanceDTO maintenanceDTO, Integer id){

        Maintenance maintenance = maintenanceRepository.findMaintenanceById(id);

        if (maintenance == null){
            throw new ApiException("Maintenance not found !");
        }

        maintenance.setTitle(maintenanceDTO.getTitle());
        maintenance.setDescription(maintenanceDTO.getDescription());
        maintenance.setLocation(maintenanceDTO.getLocation());
        maintenance.setPriority(maintenanceDTO.getPriority());
        maintenance.setAssignedStaffId((maintenanceDTO.getAssignedStaffId()));
        maintenance.setReportedBy((maintenanceDTO.getReportedBy()));
        maintenance.setCategory((maintenanceDTO.getCategory()));
        maintenance.setAttachmentUrl((maintenanceDTO.getAttachmentUrl()));

        maintenanceRepository.save(maintenance);
    }

    public void deleteMaintenance(Integer id){

        Maintenance maintenance = maintenanceRepository.findMaintenanceById(id);

        if (maintenance == null){
            throw new ApiException("Maintenance not found !");
        }

        maintenanceRepository.delete(maintenance);
    }

}