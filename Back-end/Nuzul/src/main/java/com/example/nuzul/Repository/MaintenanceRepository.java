package com.example.nuzul.Repository;

import com.example.nuzul.Model.Maintenance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MaintenanceRepository extends JpaRepository<Maintenance, Integer> {


    Maintenance findMaintenanceById(Integer id);
}
