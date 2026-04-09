package com.example.nuzul.seeder;

import com.example.nuzul.Model.Navigation;

import com.example.nuzul.Repository.NavigationRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class NavigationSeeder implements CommandLineRunner {

    private final NavigationRepository navigationRepository;

    public NavigationSeeder(NavigationRepository navigationRepository) {
        this.navigationRepository = navigationRepository;
    }

    @Override
    public void run(String... args) {


        // Rename PAGE_MAINTENANCE to PAGE_TASKS if it exists
        Navigation maintenance = navigationRepository.findByCode("PAGE_MAINTENANCE");
        if (maintenance != null) {
            maintenance.setCode("PAGE_TASKS");
            maintenance.setDescription("Tasks management page");
            navigationRepository.save(maintenance);
        } else {
            createIfNotExists("PAGE_TASKS", "Tasks management page");
        }

        // Remove obsolete navigations
        String[] toDelete = {"PAGE_CAMERA", "PAGE_PRICING", "PAGE_FINANCIAL"};
        for (String code : toDelete) {
            Navigation nav = navigationRepository.findByCode(code);
            if (nav != null) {
                navigationRepository.delete(nav);
            }
        }

        createIfNotExists("PAGE_DASHBOARD", "Dashboard page");
        createIfNotExists("PAGE_ROOMS", "Rooms page");
        createIfNotExists("PAGE_BOOKINGS", "Bookings page");
        createIfNotExists("PAGE_GUESTS", "Guests page");
        createIfNotExists("PAGE_CONTRACTS", "Contracts page");
        createIfNotExists("PAGE_STAFF", "Staff management page");
        createIfNotExists("PAGE_SUBSCRIPTION", "Subscription page");
    }

    private void createIfNotExists(String code, String description) {
        if (navigationRepository.findByCode(code) == null) {
            Navigation p = new Navigation();
            p.setCode(code);
            p.setDescription(description);
            navigationRepository.save(p);
        }
    }
}
