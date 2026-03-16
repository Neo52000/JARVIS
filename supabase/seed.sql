insert into public.organizations (id, name, slug)
values ('11111111-1111-1111-1111-111111111111', 'Hologram Demo', 'hologram-demo')
on conflict do nothing;

insert into public.devices (organization_id, name, serial_number, status, current_version, notes)
values
('11111111-1111-1111-1111-111111111111', 'Fan Hall 01', 'FAN-H-001', 'online', '1.0.0', 'Device vitrine'),
('11111111-1111-1111-1111-111111111111', 'Fan Desk 01', 'FAN-D-001', 'offline', '0.9.7', 'Device bureau')
on conflict do nothing;

insert into public.animation_packs (organization_id, name, version, status)
values
('11111111-1111-1111-1111-111111111111', 'Jarvis Blue', '1.0.0', 'published'),
('11111111-1111-1111-1111-111111111111', 'Alert Red', '1.0.0', 'draft')
on conflict do nothing;

insert into public.state_mappings (organization_id, state_code, animation_file)
values
('11111111-1111-1111-1111-111111111111', 'idle', 'idle.mp4'),
('11111111-1111-1111-1111-111111111111', 'listening', 'listen.mp4'),
('11111111-1111-1111-1111-111111111111', 'thinking', 'think.mp4'),
('11111111-1111-1111-1111-111111111111', 'speaking', 'speak.mp4')
on conflict do nothing;
