package com.example.nuzul.Repository;

import com.example.nuzul.Model.Contract;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ContractRepository extends JpaRepository<Contract, Long> {


    Contract findContractById(Long id);

    List<Contract> findAllByStatus(Contract.ContractStatus contractStatus);

    List<Contract> findByVendorNameContainingIgnoreCaseOrContractTypeOrContactPerson(String vendorName, Contract.ContractType contractType, String contactPerson);

    List<Contract> findByHotelId(Long hotelId);
}
