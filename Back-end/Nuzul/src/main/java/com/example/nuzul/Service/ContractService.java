package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.ContractDTO;
import com.example.nuzul.Model.Contract;
import com.example.nuzul.Repository.ContractRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ContractService {

    private final ContractRepository contractRepository;

    public List<Contract> getAll (){
        return contractRepository.findAll();
    }

    public Contract getContract (Integer id){
        Contract contract = contractRepository.findContractById(id);

        if (contract == null){
            throw new ApiException("Contract not found !");
        }

        return contract;

    }

    public void add(ContractDTO contractDTO) {
        Contract contract = new Contract();
        // set DTO values
        contract.setVendorName(contractDTO.getVendorName());
        contract.setContractType(contractDTO.getContractType());
        contract.setContactPerson(contractDTO.getContactPerson());
        contract.setContactEmail(contractDTO.getContactEmail());
        contract.setContactPhone(contractDTO.getContactPhone());
        contract.setDescription((contractDTO.getDescription()));
        contract.setEndDate((contractDTO.getEndDate()));
        contract.setPaymentTerms((contractDTO.getPaymentTerms()));
        contract.setTotalValue((contractDTO.getTotalValue()));
        contract.setStartDate((contractDTO.getStartDate()));

        contractRepository.save(contract);
    }

    public void updateContract(ContractDTO contractDTO, Integer id){

        Contract contract = contractRepository.findContractById(id);

        if (contract == null){
            throw new ApiException("Contract not found !");
        }

        contract.setVendorName(contractDTO.getVendorName());
        contract.setContractType(contractDTO.getContractType());
        contract.setContactPerson(contractDTO.getContactPerson());
        contract.setContactEmail(contractDTO.getContactEmail());
        contract.setContactPhone(contractDTO.getContactPhone());
        contract.setDescription((contractDTO.getDescription()));
        contract.setEndDate((contractDTO.getEndDate()));
        contract.setPaymentTerms((contractDTO.getPaymentTerms()));
        contract.setTotalValue((contractDTO.getTotalValue()));
        contract.setStartDate((contractDTO.getStartDate()));

        contractRepository.save(contract);
    }

    public void deleteContract(Integer id){

        Contract contract = contractRepository.findContractById(id);

        if (contract == null){
            throw new ApiException("Contract not found !");
        }

        contractRepository.delete(contract);
    }


    public Integer getActiveNum(){
        return contractRepository.findAllByStatus(Contract.ContractStatus.ACTIVE).size();
    }
    public Integer getOccupiedNum(){
        return contractRepository.findAllByStatus(Contract.ContractStatus.EXPIRING).size();
    }
    public Integer getMaintenanceNum(){
        return contractRepository.findAllByStatus(Contract.ContractStatus.EXPIRED).size();
    }

    public Integer getTotalNum(){
        return contractRepository.findAll().size();
    }

    public List<Contract> getRoomsByStatus(Contract.ContractStatus status){
        return contractRepository.findAllByStatus(status);
    }

    public Double getTotalCost(){

        List<Contract> contract = contractRepository.findAll();

        Double sum = 0.0;

        for (Contract b : contract){

            sum = sum + b.getTotalValue();

        }


        return sum;
    }
}