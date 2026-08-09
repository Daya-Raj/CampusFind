package com.campusFind.service;

import com.campusFind.entity.Location;

import java.util.List;

public interface LocationService {

    List<Location> getAllLocations();

    Location getLocationById(Long id);

    List<Location> searchLocations(String name);

    List<Location> getLocationsByCategory(String category);

    Location createLocation(Location location);

    Location updateLocation(Long id, Location location);

    void deleteLocation(Long id);
}