package com.example.nuzul.Controller;

import com.example.nuzul.Api.ApiResponse;
import com.example.nuzul.DTOin.TasksDTO;
import com.example.nuzul.Model.Tasks;
import com.example.nuzul.Service.TasksService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/tasks")
@RequiredArgsConstructor
public class TasksController {

    private final TasksService tasksService;

    @GetMapping("/get/{id}")
    public ResponseEntity<?> getTask(@PathVariable Long id ) {
        return ResponseEntity.status(HttpStatus.OK).body(tasksService.getTask(id));
    }

    @GetMapping("/getAll")
    public ResponseEntity<?> getAll() {
        return ResponseEntity.status(HttpStatus.OK).body(tasksService.getAll());
    }

    @GetMapping("/filter")
    public ResponseEntity<?> filterTasks(
            @RequestParam(required = false) Long hotelId,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String priority,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Long assignedTo,
            @RequestParam(required = false) Long contractId) {
        return ResponseEntity.status(HttpStatus.OK).body(tasksService.getFilteredTasks(hotelId, status, priority, category, assignedTo, contractId));
    }


    @PostMapping("/add")
    public ResponseEntity<?> addTask(@Valid @RequestBody TasksDTO tasksDTO) {
        tasksService.add(tasksDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse("Task created successfully"));
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<?> updateTask(@Valid @RequestBody TasksDTO tasksDTO, @PathVariable Long id ) {
        tasksService.updateTask(tasksDTO, id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Task has been updated successfully !"));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<?> deleteTask(@PathVariable Long id ) {
        tasksService.deleteTask(id);
        return ResponseEntity.status(HttpStatus.OK).body(new ApiResponse("Task has been deleted successfully !"));
    }
}
