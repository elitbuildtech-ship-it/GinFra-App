USE ginfra_crm;

INSERT IGNORE INTO users (id, name, email, password, role, phone) VALUES
(1, 'Admin User', 'admin@ginfra.com', '$2a$12$wExB2JaYrMaPSLcC3YxS4eJ7sxr5v2zO9e8x1AkOvJuGsZVZHoIXm', 'admin', '+91 90000 00001'),
(2, 'Amit Singh', 'amit@ginfra.com', '$2a$12$wExB2JaYrMaPSLcC3YxS4eJ7sxr5v2zO9e8x1AkOvJuGsZVZHoIXm', 'manager', '+91 90000 00002'),
(3, 'Sneha Patel', 'sneha@ginfra.com', '$2a$12$wExB2JaYrMaPSLcC3YxS4eJ7sxr5v2zO9e8x1AkOvJuGsZVZHoIXm', 'agent', '+91 90000 00003');

INSERT IGNORE INTO leads (id, name, phone, budget, source, status, assigned_to) VALUES
(1, 'Rajesh Kumar', '+91 98765 43210', '45L', 'Website', 'new', 3),
(2, 'Priya Sharma', '+91 87654 32109', '72L', 'Referral', 'contacted', 3),
(3, 'Arun Mehta', '+91 76543 21098', '1.2Cr', 'Walk-in', 'visit', 2),
(4, 'Sunita Patel', '+91 65432 10987', '58L', 'MagicBricks', 'negotiation', 2),
(5, 'Vikram Singh', '+91 54321 09876', '95L', '99Acres', 'closed', 3);

INSERT IGNORE INTO site_visits (id, lead_id, user_id, visit_date, location, notes) VALUES
(1, 3, 2, '2026-04-15 10:00:00', 'Royal Enclave', 'Interested in 3BHK'),
(2, 2, 3, '2026-04-15 14:00:00', 'Skyline Towers', 'Budget flexible');

INSERT IGNORE INTO expenses (id, user_id, amount, category, description, status) VALUES
(1, 2, 2500.00, 'Travel', 'Site visit transport', 'pending'),
(2, 3, 3200.00, 'Meals', 'Client lunch meeting', 'approved'),
(3, 2, 8500.00, 'Marketing', 'Flyers printing', 'approved');

INSERT IGNORE INTO attendance (id, user_id, date, check_in, check_out, status) VALUES
(1, 1, '2026-04-15', '09:00:00', '18:00:00', 'present'),
(2, 2, '2026-04-15', '09:15:00', '18:30:00', 'present'),
(3, 3, '2026-04-15', '10:00:00', '15:00:00', 'half_day');

INSERT IGNORE INTO inventory (id, property_name, location, price, status, added_by) VALUES
(1, 'Green Valley Phase 2', 'Noida Extension', 4500000.00, 'available', 1),
(2, 'Skyline Towers', 'Gurugram Sector 67', 7200000.00, 'available', 1),
(3, 'Metro View Residency', 'Dwarka Expressway', 9500000.00, 'sold', 2);

INSERT IGNORE INTO clients (id, name, phone, email, linked_lead_id) VALUES
(1, 'Vikram Singh', '+91 54321 09876', 'vikram@email.com', 5),
(2, 'Meera Iyer', '+91 98712 34567', 'meera@email.com', NULL);
