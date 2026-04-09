package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.TasksDTO;
import com.example.nuzul.Model.Tasks;
import com.example.nuzul.Repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import jakarta.persistence.criteria.Predicate;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class TasksService {

    private final TasksRepository tasksRepository;
    private final UserRepository userRepository;
    private final ContractRepository contractRepository;
    private final HotelRepository hotelRepository;
    private final RoomRepository roomRepository;
    private final EmailService emailService;


    public List<Tasks> getAll (){
        return tasksRepository.findAll();
    }

    public List<Tasks> getFilteredTasks(Long hotelId, String statusStr, String priorityStr, String categoryStr, Long assignedTo, Long contractId) {
        Tasks.Status status = null;
        if (statusStr != null && !statusStr.isEmpty() && !statusStr.equalsIgnoreCase("all")) {
            try { status = Tasks.Status.valueOf(statusStr.toUpperCase()); } catch (Exception ignored) {}
        }

        Tasks.Priority priority = null;
        if (priorityStr != null && !priorityStr.isEmpty() && !priorityStr.equalsIgnoreCase("all")) {
            try { priority = Tasks.Priority.valueOf(priorityStr.toUpperCase()); } catch (Exception ignored) {}
        }

        Tasks.Category category = null;
        if (categoryStr != null && !categoryStr.isEmpty() && !categoryStr.equalsIgnoreCase("all")) {
            try { category = Tasks.Category.valueOf(categoryStr.toUpperCase()); } catch (Exception ignored) {}
        }

        final Tasks.Status finalStatus = status;
        final Tasks.Priority finalPriority = priority;
        final Tasks.Category finalCategory = category;

        return tasksRepository.findAll((Specification<Tasks>) (root, query, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (hotelId != null) {
                predicates.add(criteriaBuilder.equal(root.get("hotel").get("id"), hotelId));
            }
            if (finalStatus != null) {
                predicates.add(criteriaBuilder.equal(root.get("status"), finalStatus));
            }
            if (finalPriority != null) {
                predicates.add(criteriaBuilder.equal(root.get("priority"), finalPriority));
            }
            if (finalCategory != null) {
                predicates.add(criteriaBuilder.equal(root.get("category"), finalCategory));
            }
            if (assignedTo != null) {
                predicates.add(criteriaBuilder.equal(root.get("assignedTo").get("id"), assignedTo));
            }
            if (contractId != null) {
                predicates.add(criteriaBuilder.equal(root.get("contract").get("id"), contractId));
            }

            return criteriaBuilder.and(predicates.toArray(new Predicate[0]));
        });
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
        mapDtoToEntity(tasksDTO, tasks);
        tasksRepository.save(tasks);
        sendNotification(tasks);
    }

    public void updateTask(TasksDTO tasksDTO, Long id){
        Tasks tasks = tasksRepository.findMaintenanceById(id);
        if (tasks == null){
            throw new ApiException("Maintenance not found !");
        }
        mapDtoToEntity(tasksDTO, tasks);
        tasksRepository.save(tasks);
        sendNotification(tasks);
    }

    private void mapDtoToEntity(TasksDTO dto, Tasks task) {
        task.setTitle(dto.getTitle());
        task.setDescription(dto.getDescription());
        task.setLocation(dto.getLocation());
        task.setPriority(dto.getPriority());
        task.setReportedBy(dto.getReportedBy());
        task.setCategory(dto.getCategory());
        task.setStatus(dto.getStatus());

        if (dto.getHotelId() != null) {
            task.setHotel(hotelRepository.findHotelById(dto.getHotelId()));
        }

        if (dto.getAssignedTo() != null) {
            task.setAssignedTo(userRepository.findById(dto.getAssignedTo()).orElse(null));
        } else {
            task.setAssignedTo(null);
        }

        if (dto.getContractId() != null) {
            task.setContract(contractRepository.findById(dto.getContractId()).orElse(null));
        } else {
            task.setContract(null);
        }
    }

    private void sendNotification(Tasks task) {
        // Send to Assigned Staff
        if (task.getAssignedTo() != null && task.getAssignedTo().getEmail() != null) {
            emailService.sendTaskAssignmentEmail(
                task.getAssignedTo().getEmail(),
                task.getAssignedTo().getFirstName() + " " + task.getAssignedTo().getLastName(),
                task.getTitle(),
                task.getDescription(),
                task.getLocation()
            );
        }

        // Send to Contract Contact
        if (task.getContract() != null && task.getContract().getContactEmail() != null) {
            emailService.sendTaskAssignmentEmail(
                task.getContract().getContactEmail(),
                task.getContract().getContactPerson() != null ? task.getContract().getContactPerson() : task.getContract().getVendorName(),
                task.getTitle(),
                task.getDescription(),
                task.getLocation()
            );
        }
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