package com.example.nuzul.DTOin;

import jakarta.validation.constraints.NotEmpty;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
public class RoleCreateDTO {
    private String name;
    private String description;
    @NotEmpty
    private List<Long> navigationIds;
}

