package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.ContractDTO;
import com.example.nuzul.Model.Contract;
import com.example.nuzul.Model.Hotel;
import com.example.nuzul.Repository.ContractRepository;
import com.example.nuzul.Repository.HotelRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class ContractServiceTest {

    @Mock
    private ContractRepository contractRepository;
    @Mock
    private HotelRepository hotelRepository;

    @InjectMocks
    private ContractService contractService;

    private Hotel hotel;
    private Contract contract;
    private ContractDTO contractDTO;

    @BeforeEach
    void setUp() {
        hotel = new Hotel();
        hotel.setId(1L);

        contract = new Contract();
        contract.setId(1L);
        contract.setVendorName("Laundry Pro");
        contract.setContactEmail("laundry@pro.com");

        contractDTO = new ContractDTO();
        contractDTO.setHotelId(1L);
        contractDTO.setVendorName("Laundry Pro");
        contractDTO.setContractType(Contract.ContractType.LAUNDRY);
        contractDTO.setContactPerson("John Smith");
        contractDTO.setContactEmail("laundry@pro.com");
        contractDTO.setContactPhone("123456789");
        contractDTO.setStartDate(LocalDate.now());
        contractDTO.setEndDate(LocalDate.now().plusMonths(6));
        contractDTO.setTotalValue(5000.0);
        contractDTO.setDescription("Laundry services");
    }

    @Test
    void addContract_Success() {
        when(hotelRepository.findById(1L)).thenReturn(Optional.of(hotel));

        contractService.add(contractDTO);

        verify(contractRepository, times(1)).save(any(Contract.class));
    }

    @Test
    void updateContract_Success() {
        when(contractRepository.findContractById(1L)).thenReturn(contract);

        contractService.updateContract(contractDTO, 1L);

        verify(contractRepository, times(1)).save(contract);
        assertEquals("Laundry Pro", contract.getVendorName());
    }

    @Test
    void deleteContract_Success() {
        when(contractRepository.findContractById(1L)).thenReturn(contract);

        contractService.deleteContract(1L);

        verify(contractRepository, times(1)).delete(contract);
    }
}
