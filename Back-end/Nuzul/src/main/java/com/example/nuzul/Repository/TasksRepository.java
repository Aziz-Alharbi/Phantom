package com.example.nuzul.Repository;

import com.example.nuzul.Model.Tasks;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TasksRepository extends JpaRepository<Tasks, Long>, JpaSpecificationExecutor<Tasks> {


    Tasks findMaintenanceById(Long id);

    List<Tasks> findAllByStatus(Tasks.Status status);

    List<Tasks> findAllByCategory(Tasks.Category category);
}
