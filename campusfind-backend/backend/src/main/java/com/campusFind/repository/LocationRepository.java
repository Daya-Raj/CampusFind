package com.campusFind.repository;

import com.campusFind.entity.Location;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LocationRepository extends JpaRepository<Location, Long> {

    List<Location> findByNameContainingIgnoreCase(String name);

    List<Location> findByCategoryIgnoreCase(String category);
}