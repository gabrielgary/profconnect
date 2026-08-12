CREATE DATABASE profconnect;
CREATE EXTENSION if not exists 'pgcrypto';
CREATE EXTENSION if not exists 'uuid-ossp';
create type TUserType as enum('client','admin','profissional');
create type TUserStatus as enum('active','inactive','banned','deleted','waiting_verification');
create type TStatusDocument as enum('analysis','checked','rejected');
create type TStatusService as enum('open','closed','');
create type TStatusRequest as enum('peding','accepted','rejected');
create type TActionAudit as enum('created', 'updated','deleted','requested','evaluated','paid');
create type TNotificationType as enum ('INFO','WARNING','SUCCESS','ERROR');
create type TStatusTransaction as enum('Blocked','Completed','Pending','Canceled');
-- ============================================
-- USERS, AUTHENTICATION, AUTHORIZATION AND SECURITY
-- ============================================

CREATE TABLE users (
    user_code UUID primary key default gen_random_uuid(),
    user_name VARCHAR(150) NOT NULL, 
    user_email VARCHAR(150) UNIQUE NOT NULL,
    user_phone VARCHAR(20) UNIQUE NOT NULL,
    user_password VARCHAR(255) NOT NULL,
    user_avatar text,
    user_type TUserType default 'client',
    is_online boolean default false,
    status_user TUserStatus default 'waiting_verification',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
create table profiles(
    profile_code UUID primary key default gen_random_uuid(),
    user_code UUID unique references users(user_code),
    title_job varchar(200),
    bio text,
    average_rating decimal(3,2) default 0.00,
    open_to_work boolean default true,
    is_verificated boolean default false
);
create table document(
    document_code UUID primary key default gen_random_uuid(),
    profile_code UUID references profiles(profile_code),
    unique_code_document varchar(50) unique not null,
    image_document text[],
    status_document TStatusDocument default 'analysis',
    created_at timestamp default CURRENT_TIMESTAMP
);
-- =================================================
-- SERVICES 
-- =================================================
create table category(
    category_code UUID primary key default gen_random_uuid(),
    category_name varchar(100),
    category_descriptioin text
); 
create table service(
    service_code UUID primary key default gen_random_uuid(),
    client_code UUID references users(user_code),
    service_category UUID references category(category_code),
    service_title varchar(100),
    servico_description text,
    service_price decimal(10,2),
    service_status TStatusService default 'open',
    service_images text[] null,
    created_at timestamp default CURRENT_TIMESTAMP
);
create table proposal(
    proposal_code UUID primary key default gen_random_uuid(),
    code_profissional UUID references users(user_code) not null,
    code_service UUID references service(service_code),
    message_proposal text,
    proposal_value decimal(12,2),
    create_at timestamp default current_timestamp
);
create table closed_agreement(
    closed_agreement_code UUID primary key default gen_random_uuid(),
    code_client UUID references users(user_code) not null,
    code_profissional UUID references users(user_code) not null,
    code_service UUID references service(service_code),
    proposal_code UUID references proposal(proposal_code),
    unique(code_service code_profissional)
    created_at timestamp default current_timestamp
);
create table chat(
    chat_code UUID primary key default gen_random_uuid(),
    client_code UUID references users(user_code) not null,
    profissional_code UUID references users(user_code) not null,
    created_at timestamp default now(),
    unique(client_code, profissional_code)
);
create table messages(
    message_code UUID primary key default gen_random_uuid(),
    chat_code UUID references chat(chat_code),
    sender_code UUID references users(user_code),
    message_text text not null,
    is_read boolean default false,
    created_at timestamp default now()
);

create table wallet(
    wallet_code UUID primary key default gen_random_uuid(),
    user_code UUID unique references users(user_code),
    balance decimal(12,2) default 0.00,
    is_active boolean default true

);
create table transactions(
    transactions_code UUID primary key default gen_random_uuid(),
    closed_agreement_code UUID references closed_agreement(closed_agreement_code),
    sender_code UUID references users(user_code),
    receiver_code UUID references users(user_code),
    status_transactions TStatusTransaction default 'Pending',
    amount decimal(12,2) not null,
    platform_fee decimal(12,2) default 0.00,
    created_at timestamp default current_timestamp
);
create table evaluation(
    evaluation_code UUID primary key default gen_random_uuid(),
    client_code UUID references users(user_code),
    profissional_code UUID references users(user_code),
    service_code UUID references service(service_code),
    comment text,
    stars int check(stars<6 and stars>0),
    created_at timestamp default CURRENT_TIMESTAMP
);
create table favorite(
    favorite_code UUID primary key default gen_random_uuid(),
    client_code UUID references users(user_code),
    profissional_code UUID references users(user_code),
    created_at timestamp default CURRENT_TIMESTAMP
);
CREATE TABLE audit (
    audit_code UUID primary key default gen_random_uuid(),    
    user_code uuid REFERENCES users(user_code) on delete set null,
    action_audit TActionAudit,  
    details_audit TEXT,               
    datetime_audit TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP 
);
CREATE TABLE log (
    log_code UUID primary key default gen_random_uuid(), 
    user_code uuid REFERENCES users(user_code),
    user_ip inet not null,
    user_navigator varchar(30),
    user_device varchar(30),
    datetime_in TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP, 
    datetime_out TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP 
);
create table refreshToken(
    code_refresh_token uuid primary key default gen_random_uuid(),
    user_code uuid references users(user_code),
    token text not null,
    expires_at TIMESTAMPTZ NOT NULL,
    revoked boolean default false,
    created_at TIMESTAMPTZ DEFAULT NOW()

);
create table oauth();
create table notification(
    notification_code UUID primary key default gen_random_uuid(),
    notification_message text,
    notification_type TNotificationType,
    code_user UUID references users(user_code) not null

);

create index idx_email_user on users(user_email);
create index idx_phone_user on users(user_phone);
create index idx_category_name on category(category_name);
create index idx_service_title on service(service_title);
create index idx_status_transactions on transactions(status_transactions);