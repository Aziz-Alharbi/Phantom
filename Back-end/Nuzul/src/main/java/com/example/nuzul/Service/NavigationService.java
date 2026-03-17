package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.Model.Navigation;
import com.example.nuzul.Repository.NavigationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class NavigationService {

    private final NavigationRepository navigationRepository;


    public List<Navigation> getAll (){
        return navigationRepository.findAll();
    }

    public Navigation getNavigation (Long id){
        Navigation navigation = navigationRepository.findNavigationById(id);

        if (navigation == null){
            throw new ApiException("Navigation not found !");
        }

        return navigation;
    }


    public void addNavigation(Navigation newNavigation) {
        Navigation navigation = new Navigation();
        // set DTO values
        navigation.setDescription(newNavigation.getDescription());
        navigation.setCode(newNavigation.getCode());

        navigationRepository.save(navigation);
    }



    public void updateNavigation(Navigation newNavigation, Long id){

        Navigation navigation = navigationRepository.findNavigationById(id);

        if (navigation == null){
            throw new ApiException("Navigation not found !");
        }

        navigation.setDescription(newNavigation.getDescription());
        navigation.setCode(newNavigation.getCode());

        navigationRepository.save(navigation);
    }

    public void deleteNavigation(Long id){

        Navigation navigation = navigationRepository.findNavigationById(id);

        if (navigation == null){
            throw new ApiException("Navigation not found !");
        }

        navigationRepository.delete(navigation);
    }

}