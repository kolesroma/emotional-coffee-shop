create table emotional_profile
(
    id                           bigserial primary key,
    user_id                      bigserial not null references users (id),
    aggregated_emotional_profile jsonb     not null,
    dominant_group_emotion       jsonb     not null,
    emotion_summary              jsonb     not null,
    created_at                   timestamp with time zone default now()
);
