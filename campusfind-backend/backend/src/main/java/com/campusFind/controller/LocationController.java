package com.campusFind.controller;

import com.campusFind.entity.Location;
import com.campusFind.service.LocationService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/locations")
@RequiredArgsConstructor
public class LocationController {

    private final LocationService locationService;

    @GetMapping
    public List<Location> getAllLocations() {
        return locationService.getAllLocations();
    }

    @GetMapping("/{id}")
    public Location getLocationById(
            @PathVariable Long id) {

        return locationService.getLocationById(id);
    }

    @GetMapping("/search")
    public List<Location> searchLocations(
            @RequestParam String name) {

        return locationService.searchLocations(name);
    }

    @GetMapping("/category")
    public List<Location> getLocationsByCategory(
            @RequestParam String category) {

        return locationService
                .getLocationsByCategory(category);
    }

    @PostMapping
    public Location createLocation(
            @RequestBody Location location) {

        return locationService.createLocation(location);
    }

    @PutMapping("/{id}")
    public Location updateLocation(
            @PathVariable Long id,
            @RequestBody Location location) {

        return locationService.updateLocation(
                id,
                location
        );
    }

    @DeleteMapping("/{id}")
    public String deleteLocation(
            @PathVariable Long id) {

        locationService.deleteLocation(id);

        return "Location deleted successfully";
    }
}