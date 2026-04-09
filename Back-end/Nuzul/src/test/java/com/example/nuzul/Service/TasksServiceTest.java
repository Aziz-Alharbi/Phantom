package com.example.nuzul.Service;

import com.example.nuzul.DTOin.TasksDTO;
import com.example.nuzul.Model.*;
import com.example.nuzul.Repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.ArgumentMatchers.contains;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class TasksServiceTest {

    @Mock
    private TasksRepository tasksRepository;
    @Mock
    private UserRepository userRepository;
    @Mock
    private ContractRepository contractRepository;
    @Mock
    private HotelRepository hotelRepository;
    @Mock
    private EmailService emailService;

    @InjectMocks
    private TasksService tasksService;

    private User staff;
    private Contract contract;
    private TasksDTO tasksDTO;

    @BeforeEach
    void setUp() {
        staff = new User();
        staff.setId(1L);
        staff.setFirstName("John");
        staff.setLastName("Doe");
        staff.setEmail("john.doe@hotel.com");

        contract = new Contract();
        contract.setId(1L);
        contract.setVendorName("Cleaners Inc");
        contract.setContactEmail("contact@cleaners.com");
        contract.setContactPerson("Jane Smith");

        tasksDTO = new TasksDTO();
        tasksDTO.setTitle("Fix Sink");
        tasksDTO.setDescription("Kitchen sink is leaking");
        tasksDTO.setLocation("Kitchen");
        tasksDTO.setPriority(Tasks.Priority.HIGH);
        tasksDTO.setCategory(Tasks.Category.PLUMBING);
        tasksDTO.setStatus(Tasks.Status.PENDING);
    }

    @Test
    void add_TaskWithStaffAssignment_SendsEmail() {
        tasksDTO.setAssignedTo(1L);
        when(userRepository.findById(1L)).thenReturn(Optional.of(staff));
        
        tasksService.add(tasksDTO);

        verify(tasksRepository).save(any(Tasks.class));
        verify(emailService).sendTaskAssignmentEmail(
            eq("john.doe@hotel.com"),
            contains("John Doe"),
            eq("Fix Sink"),
            any(),
            any()
        );
    }

    @Test
    void add_TaskWithContractAssignment_SendsEmail() {
        tasksDTO.setContractId(1L);
        when(contractRepository.findById(1L)).thenReturn(Optional.of(contract));
        
        tasksService.add(tasksDTO);

        verify(tasksRepository).save(any(Tasks.class));
        verify(emailService).sendTaskAssignmentEmail(
            eq("contact@cleaners.com"),
            eq("Jane Smith"),
            eq("Fix Sink"),
            any(),
            any()
        );
    }

    @Test
    void add_TaskWithBothAssignments_SendsBothEmails() {
        tasksDTO.setAssignedTo(1L);
        tasksDTO.setContractId(1L);
        when(userRepository.findById(1L)).thenReturn(Optional.of(staff));
        when(contractRepository.findById(1L)).thenReturn(Optional.of(contract));
        
        tasksService.add(tasksDTO);

        verify(emailService, times(2)).sendTaskAssignmentEmail(any(), any(), any(), any(), any());
    }

    @Test
    void updateTask_Success() {
        Tasks task = new Tasks();
        task.setId(1L);
        when(tasksRepository.findMaintenanceById(1L)).thenReturn(task);
        
        tasksService.updateTask(tasksDTO, 1L);

        verify(tasksRepository).save(task);
        assertEquals("Fix Sink", task.getTitle());
    }
}
