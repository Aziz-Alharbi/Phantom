package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.OfferDTO;
import com.example.nuzul.Model.Offer;
import com.example.nuzul.Repository.OfferRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class OfferService {

    private final OfferRepository offerRepository;

    public List<Offer> getAll (){
        return offerRepository.findAll();
    }

    public Offer getOffer (Integer id){
        Offer offer = offerRepository.findOfferById(id);

        if (offer == null){
            throw new ApiException("Offer not found !");
        }

        return offer;

    }

    public void add(OfferDTO offerDTO) {
        Offer offer = new Offer();
        // set DTO values
        offer.setDescription(offerDTO.getDescription());
        offer.setDiscountType(offerDTO.getDiscountType());
        offer.setDiscountValue(offerDTO.getDiscountValue());
        offer.setStartDate(offerDTO.getStartDate());
        offer.setEndDate(offerDTO.getEndDate());
        offer.setTitle((offerDTO.getTitle()));
        offer.setApplicableRoomTypes((offerDTO.getApplicableRoomTypes()));


        offerRepository.save(offer);
    }

    public void updateOffer(OfferDTO offerDTO, Integer id){

        Offer offer = offerRepository.findOfferById(id);

        if (offer == null){
            throw new ApiException("Offer not found !");
        }

        offer.setDescription(offerDTO.getDescription());
        offer.setDiscountType(offerDTO.getDiscountType());
        offer.setDiscountValue(offerDTO.getDiscountValue());
        offer.setStartDate(offerDTO.getStartDate());
        offer.setEndDate(offerDTO.getEndDate());
        offer.setTitle((offerDTO.getTitle()));
        offer.setApplicableRoomTypes((offerDTO.getApplicableRoomTypes()));

        offerRepository.save(offer);
    }

    public void deleteOffer(Integer id){

        Offer offer = offerRepository.findOfferById(id);

        if (offer == null){
            throw new ApiException("Offer not found !");
        }

        offerRepository.delete(offer);
    }

}