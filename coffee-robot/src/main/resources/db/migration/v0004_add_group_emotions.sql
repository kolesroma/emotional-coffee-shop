create table group_emotions
(
    id                           bigserial primary key,
    total_faces                  integer not null,
    aggregated_emotional_profile jsonb   not null,
    dominant_group_emotion       jsonb   not null,
    emotion_summary              jsonb   not null,
    created_at                   timestamp with time zone default now()
);
