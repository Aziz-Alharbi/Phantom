package com.example.nuzul.Service;

import com.example.nuzul.Api.ApiException;
import com.example.nuzul.DTOin.CameraDTO;
import com.example.nuzul.Model.Camera;
import com.example.nuzul.Model.Room;
import com.example.nuzul.Repository.CameraRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CameraService {

    private final CameraRepository cameraRepository;

    public List<Camera> getAll (){
        return cameraRepository.findAll();
    }

    public Camera getCamera (Integer id){
        Camera camera = cameraRepository.findCameraById(id);

        if (camera == null){
            throw new ApiException("Camera not found !");
        }

        return camera;

    }

    public void add(CameraDTO cameraDTO) {
        Camera camera = new Camera();
        // set DTO values
        camera.setName(cameraDTO.getName());
        camera.setLocation(cameraDTO.getLocation());
        camera.setStreamUrl(cameraDTO.getStreamUrl());


        cameraRepository.save(camera);
    }

    public void updateCamera(CameraDTO cameraDTO, Integer id){

        Camera camera = cameraRepository.findCameraById(id);

        if (camera == null){
            throw new ApiException("Camera not found !");
        }

        camera.setName(cameraDTO.getName());
        camera.setLocation(cameraDTO.getLocation());
        camera.setStreamUrl(cameraDTO.getStreamUrl());

        cameraRepository.save(camera);
    }

    public void deleteCamera(Integer id){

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