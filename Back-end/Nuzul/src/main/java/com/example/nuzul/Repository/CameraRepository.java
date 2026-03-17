package com.example.nuzul.Repository;

import com.example.nuzul.Model.Camera;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Collection;

@Repository
public interface CameraRepository extends JpaRepository<Camera, Long> {


    Camera findCameraById(Long id);

    Collection<Object> findAllByStatus(Camera.CameraStatus cameraStatus);
}
