CREATE DATABASE profconnect;
CREATE EXTENSION 'ossp-uucode';
create type TUserType as enum('client','admin','profissional');
create type TUserStatus as enum('active','inactive','banned','deleted','waiting verification');
create type TStatusDocument as enum('EM ANALISE','VERIFICADO','REJEITADO');
create type TStatusService as enum('Aberto','Fechado','');
create type TStatusRequest as enum('PENDENTE','ACEITE','REGEITADO');
create type TActionAudit as enum('Criou', 'Actualizou','Deletou','Solicitou','...');
create type TNotificationType as enum ('INFO','AVISO','SUCESSO','ERRO');
create type TStatusTransaction as enum('Blocked','Completed','Pedding','Canceled');
-- ============================================
-- USERS, AUTHENTICATION, AUTHORIZATION AND SECURITY
-- ============================================

CREATE TABLE users (
    user_code UUID primary key default gen_random_uuid(),
    user_name VARCHAR(150) NOT NULL, 
    user_email VARCHAR(150) UNIQUE NOT NULL,
    user_phone VARCHAR(20) UNIQUE NOT NULL,
    user_password VARCHAR(255) NOT NULL,
    user_profile VARCHAR(255),
    user_type TUserType default 'client',
    status_user TUserStatus default 'waiting verification',
    is_online boolean default false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);

CREATE TABLE profissional(
    profissional_code UUID primary key default gen_random_uuid(),
    user_code UUID unique references users(user_code),
    title_job varchar(100) not null,
    bio text,
    is_verificated boolean default false,
    open_to_work boolean default true,
    avarage_classification decimal(3,2),

);

create table document(
    document_code UUID primary key default gen_random_uuid(),
    profissional_code UUID references profissionals(profissional_code),
    unique_code_document varchar(50) unique not null,
    image_document text[],
    status_document TStatusDocument default 'EM ANALISE',
    created_at timestamp default CURRENT_TIMESTAMP,
);

-- =================================================
-- SERVICES 
-- =================================================

create table category(
    category_code UUID primary key default gen_random_uuid(),
    category_name varchar(100),
    category_descriptioin text,
);
create table service(
    service_code UUID primary key default gen_random_uuid(),
    client_code UUID references users(user_code),
    service_title varchar(100),
    servico_description text,
    service_price decimal(10,2),
    service_status TStatusService default 'Aberto',
    service_images text[] null,
    created_at timestamp default CURRENT_TIMESTAMP
);
create table request(
    request_code UUID primary key default gen_random_uuid(),
    service_code UUID references service(service_code),
    profissional_code UUID references profissional(profissional_code),
    request_message text,
    request_status TStatusRequest default 'PENDENTE'
    created_at timestamp default CURRENT_TIMESTAMP
);
create table avaluation(
    avaluation_code UUID primary key default gen_random_uuid(),
    client_code UUID references users(user_code),
    profissional_code UUID references users(user_code),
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
create table chat(
    chat_code UUID primary key default gen_random_uuid(),
    code_client UUID references users(user_code) not null,
    code_profissional UUID references users(user_code) not null,
    chat_messages json[] /* um array no formato [{client_message:string,profissional_message:}]*/
);

create table wallet(
    wallet_code UUID primary key default gen_random_uuid(),
    user_code UUID unique references users(user_code),
    wallet_amount money,
    is_active boolean default false,

);
create table closed_agreement(
    closed_agreement_code UUID primary key default gen_random_uuid(),
    code_client UUID references users(user_code) not null,
    code_profissional UUID references users(user_code) not null,
    code_service UUID references service(service_code),
    created_at timestamp default current_timestamp,
);
create table proposal(
    proposal_code UUID primary key default gen_random_uuid(),
    code_profissional UUID references users(user_code) not null,
    code_service UUID references service(service_code),
    message_proposal text,
    create_at timestamp default timestamp
);

create table transactions(
    transactions_code UUID primary key default gen_random_uuid(),
    closed_agreement_code UUID references closed_agreement(closed_agreement_code),
    status_transactions TStatusTransaction default 'Blocked'
    amount money not null,
    created_at timestamp default current_timestamp,
);
create table oauth();
create table notification(
    notification_code UUID primary key default gen_random_uuid(),
    notification_message text,
    notification_type TNotificationType,
    code_user UUID references users(user_code) not null,

);