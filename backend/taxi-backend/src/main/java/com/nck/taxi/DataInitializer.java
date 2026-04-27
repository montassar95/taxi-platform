package com.nck.taxi;

import com.nck.taxi.model.Driver;
import com.nck.taxi.repository.DriverRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final DriverRepository driverRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (driverRepository.count() == 0) {

            // ── Chauffeur test ──
            Driver driver = new Driver();
            driver.setUsername("chauffeur1");
            driver.setPassword(passwordEncoder.encode("password123"));
            driver.setName("Mohamed Ali");
            driver.setAvailable(true);
            driver.setRole(Driver.Role.DRIVER);
            driverRepository.save(driver);

            // ── Admin ──
            Driver admin = new Driver();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin2024"));
            admin.setName("Administrateur NCK");
            admin.setAvailable(false);
            admin.setRole(Driver.Role.ADMIN);
            driverRepository.save(admin);

            System.out.println("✅ Chauffeur : chauffeur1 / password123");
            System.out.println("✅ Admin     : admin / admin2024");
        }
    }
}