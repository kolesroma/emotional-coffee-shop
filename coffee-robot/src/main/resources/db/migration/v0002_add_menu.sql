CREATE TABLE menu_items
(
    id            BIGSERIAL PRIMARY KEY,
    name          VARCHAR(255) NOT NULL,
    description   VARCHAR(255),
    type          VARCHAR(255) NOT NULL,
    price         INT,
    image_base_64 TEXT         NOT NULL
);

CREATE TABLE orders
(
    id          BIGSERIAL PRIMARY KEY,
    user_id     INT NOT NULL REFERENCES users (id),
    total_price INT NOT NULL,
    created_at  TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE order_details
(
    id           BIGSERIAL PRIMARY KEY,
    order_id     INT NOT NULL REFERENCES orders (id),
    menu_item_id INT NOT NULL REFERENCES menu_items (id),
    quantity     INT NOT NULL,
    price        INT NOT NULL
);
