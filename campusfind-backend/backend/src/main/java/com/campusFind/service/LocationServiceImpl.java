package com.campusFind.service;

import com.campusFind.entity.Location;
import com.campusFind.repository.LocationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LocationServiceImpl implements LocationService {

    private final LocationRepository locationRepository;

    @Override
    public List<Location> getAllLocations() {
        return locationRepository.findAll();
    }

    @Override
    public Location getLocationById(Long id) {
        return locationRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Location not found"));
    }

    @Override
    public List<Location> searchLocations(String name) {
        return locationRepository
                .findByNameContainingIgnoreCase(name);
    }

    @Override
    public List<Location> getLocationsByCategory(
            String category) {

        return locationRepository
                .findByCategoryIgnoreCase(category);
    }

    @Override
    public Location createLocation(Location location) {
        return locationRepository.save(location);
    }

    @Override
    public Location updateLocation(
            Long id,
            Location location) {

        Location existing =
                locationRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Location not found"));

        existing.setName(location.getName());
        existing.setDescription(location.getDescription());
        existing.setCategory(location.getCategory());

        return locationRepository.save(existing);
    }

    @Override
    public void deleteLocation(Long id) {

        if (!locationRepository.existsById(id)) {
            throw new RuntimeException(
                    "Location not found");
        }

        locationRepository.deleteById(id);
    }
}