package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.TasksDTO;
import com.example.nuzul.Model.Tasks;
import com.example.nuzul.Repository.TasksRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TasksService {

    private final TasksRepository tasksRepository;


    public List<Tasks> getAll (){
        return tasksRepository.findAll();
    }

    public Tasks getTask (Long id){
        Tasks tasks = tasksRepository.findMaintenanceById(id);

        if (tasks == null){
            throw new ApiException("Maintenance not found !");
        }

        return tasks;

    }

    public void add(TasksDTO tasksDTO) {
        Tasks tasks = new Tasks();
        // set DTO values
        tasks.setTitle(tasksDTO.getTitle());
        tasks.setDescription(tasksDTO.getDescription());
        tasks.setLocation(tasksDTO.getLocation());
        tasks.setPriority(tasksDTO.getPriority());
        tasks.setReportedBy((tasksDTO.getReportedBy()));
        tasks.setCategory((tasksDTO.getCategory()));
       // maintenance.setAttachmentUrl((maintenanceDTO.getAttachmentUrl()));

        tasksRepository.save(tasks);
    }

    public void updateTask(TasksDTO tasksDTO, Long id){

        Tasks tasks = tasksRepository.findMaintenanceById(id);

        if (tasks == null){
            throw new ApiException("Maintenance not found !");
        }

        tasks.setTitle(tasksDTO.getTitle());
        tasks.setDescription(tasksDTO.getDescription());
        tasks.setLocation(tasksDTO.getLocation());
        tasks.setPriority(tasksDTO.getPriority());
        tasks.setReportedBy((tasksDTO.getReportedBy()));
        tasks.setCategory((tasksDTO.getCategory()));
        tasks.setStatus(tasksDTO.getStatus());
     //   maintenance.setAttachmentUrl((maintenanceDTO.getAttachmentUrl()));

        tasksRepository.save(tasks);
    }

    public void deleteTask(Long id){

        Tasks tasks = tasksRepository.findMaintenanceById(id);

        if (tasks == null){
            throw new ApiException("Maintenance not found !");
        }

        tasksRepository.delete(tasks);
    }

    public List<Tasks> getTaskByStatus(Tasks.Status status){
        return tasksRepository.findAllByStatus(status);
    }

    public List<Tasks> getTaskByType(Tasks.Category category){
        return tasksRepository.findAllByCategory(category);
    }





}