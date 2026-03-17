package com.example.nuzul.Repository;

import com.example.nuzul.Model.Navigation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface NavigationRepository extends JpaRepository<Navigation, Long> {


    Navigation findNavigationById(Long id);

    Navigation findByCode(String code);
}
