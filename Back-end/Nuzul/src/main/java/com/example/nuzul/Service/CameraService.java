package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.CameraDTO;
import com.example.nuzul.Model.Camera;
import com.example.nuzul.Model.Hotel;
import com.example.nuzul.Model.Room;
import com.example.nuzul.Repository.CameraRepository;
import com.example.nuzul.Repository.HotelRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CameraService {

    private final CameraRepository cameraRepository;
    private final HotelRepository hotelRepository;

    public List<Camera> getAll (){
        return cameraRepository.findAll();
    }

    public Camera getCamera (Long id){
        Camera camera = cameraRepository.findCameraById(id);

        if (camera == null){
            throw new ApiException("Camera not found !");
        }

        return camera;

    }

    public void add(CameraDTO cameraDTO) {
        Hotel hotel = hotelRepository.findById(cameraDTO.getHotelId()).orElseThrow(() -> new RuntimeException("Hotel not found"));

        Camera camera = new Camera();
        // set DTO values
        camera.setHotel(hotel);
        camera.setName(cameraDTO.getName());
        camera.setLocation(cameraDTO.getLocation());
        camera.setStreamUrl(cameraDTO.getStreamUrl());


        cameraRepository.save(camera);
    }

    public void updateCamera(CameraDTO cameraDTO, Long id){

        Camera camera = cameraRepository.findCameraById(id);

        if (camera == null){
            throw new ApiException("Camera not found !");
        }

        camera.setName(cameraDTO.getName());
        camera.setLocation(cameraDTO.getLocation());
        camera.setStreamUrl(cameraDTO.getStreamUrl());

        cameraRepository.save(camera);
    }

    public void deleteCamera(Long id){

        Camera camera = cameraRepository.findCameraById(id);

        if (camera == null){
            throw new ApiException("Camera not found !");
        }

        cameraRepository.delete(camera);
    }

//        ONLINE, OFFLINE, DISABLED

    public Integer getOnlineNum(){
        return cameraRepository.findAllByStatus(Camera.CameraStatus.ONLINE).size();
    }
    public Integer getOfflineNum(){
        return cameraRepository.findAllByStatus(Camera.CameraStatus.OFFLINE).size();
    }
    public Integer getDisabledNum(){
        return cameraRepository.findAllByStatus(Camera.CameraStatus.DISABLED).size();
    }
    public Integer getTotalNum(){
        return cameraRepository.findAll().size();
    }


}