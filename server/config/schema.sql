CREATE DATABASE IF NOT EXISTS papertrail;
USE papertrail;

/* PaperTrail Schema */

CREATE TABLE Users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    profile_image VARCHAR(500),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE Admin_Roles (
    role_id INT AUTO_INCREMENT PRIMARY KEY,
    role_name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT
);

CREATE TABLE Authors (
    author_id INT AUTO_INCREMENT PRIMARY KEY,
    author_name VARCHAR(255) UNIQUE NOT NULL,
    bio TEXT
);

CREATE TABLE Genres (
    genre_id INT AUTO_INCREMENT PRIMARY KEY,
    genre_name VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE Books (
    book_id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author_id INT NOT NULL,
    isbn VARCHAR(20),
    publisher VARCHAR(255),
    publication_year YEAR,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (author_id) REFERENCES Authors(author_id)
);

CREATE TABLE User_Admin_Roles (
    user_id INT,
    role_id INT,
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(user_id, role_id),
    FOREIGN KEY (user_id) REFERENCES Users(user_id),
    FOREIGN KEY (role_id) REFERENCES Admin_Roles(role_id)
);

CREATE TABLE Book_Genres (
    book_id INT,
    genre_id INT,
    PRIMARY KEY(book_id, genre_id),
    FOREIGN KEY (book_id) REFERENCES Books(book_id),
    FOREIGN KEY (genre_id) REFERENCES Genres(genre_id)
);

CREATE TABLE Book_Listings (
    listing_id INT AUTO_INCREMENT PRIMARY KEY,
    book_id INT NOT NULL,
    seller_id INT NOT NULL,
    condition_type ENUM('NEW','GOOD','FAIR','POOR'),
    selling_price DECIMAL(10,2),
    rental_price_per_day DECIMAL(10,2),
    listing_type ENUM('SELL','RENT','BOTH'),
    quantity INT,
    status ENUM('ACTIVE','SOLD','RENTED','INACTIVE'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (book_id) REFERENCES Books(book_id),
    FOREIGN KEY (seller_id) REFERENCES Users(user_id)
);

CREATE TABLE Book_Images (
    image_id INT AUTO_INCREMENT PRIMARY KEY,
    listing_id INT,
    image_url VARCHAR(500),
    is_primary BOOLEAN,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (listing_id) REFERENCES Book_Listings(listing_id)
);

CREATE TABLE Cart (
    cart_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

CREATE TABLE Cart_Items (
    cart_item_id INT AUTO_INCREMENT PRIMARY KEY,
    cart_id INT,
    listing_id INT,
    quantity INT,
    FOREIGN KEY (cart_id) REFERENCES Cart(cart_id),
    FOREIGN KEY (listing_id) REFERENCES Book_Listings(listing_id)
);

CREATE TABLE Orders (
    order_id INT AUTO_INCREMENT PRIMARY KEY,
    buyer_id INT,
    total_amount DECIMAL(10,2),
    order_status ENUM('PENDING','CONFIRMED','SHIPPED','DELIVERED','CANCELLED'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (buyer_id) REFERENCES Users(user_id)
);

CREATE TABLE Order_Items (
    order_item_id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT,
    listing_id INT,
    quantity INT,
    unit_price DECIMAL(10,2),
    FOREIGN KEY (order_id) REFERENCES Orders(order_id),
    FOREIGN KEY (listing_id) REFERENCES Book_Listings(listing_id)
);

CREATE TABLE Rentals (
    rental_id INT AUTO_INCREMENT PRIMARY KEY,
    listing_id INT,
    renter_id INT,
    owner_id INT,
    start_date DATE,
    due_date DATE,
    return_date DATE,
    rental_fee DECIMAL(10,2),
    rental_status ENUM('ACTIVE','RETURNED','OVERDUE'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (listing_id) REFERENCES Book_Listings(listing_id),
    FOREIGN KEY (renter_id) REFERENCES Users(user_id),
    FOREIGN KEY (owner_id) REFERENCES Users(user_id)
);

CREATE TABLE Reviews (
    review_id INT AUTO_INCREMENT PRIMARY KEY,
    reviewer_id INT,
    listing_id INT,
    rating TINYINT,
    review_text TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (reviewer_id) REFERENCES Users(user_id),
    FOREIGN KEY (listing_id) REFERENCES Book_Listings(listing_id)
);

CREATE TABLE Wishlist (
    wishlist_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    listing_id INT,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id),
    FOREIGN KEY (listing_id) REFERENCES Book_Listings(listing_id)
);

CREATE TABLE Browsing_History (
    history_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    book_id INT,
    viewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id),
    FOREIGN KEY (book_id) REFERENCES Books(book_id)
);

CREATE TABLE User_Preferred_Genres (
    user_id INT,
    genre_id INT,
    PRIMARY KEY(user_id, genre_id),
    FOREIGN KEY (user_id) REFERENCES Users(user_id),
    FOREIGN KEY (genre_id) REFERENCES Genres(genre_id)
);

CREATE TABLE User_Preferred_Authors (
    user_id INT,
    author_id INT,
    PRIMARY KEY(user_id, author_id),
    FOREIGN KEY (user_id) REFERENCES Users(user_id),
    FOREIGN KEY (author_id) REFERENCES Authors(author_id)
);

CREATE TABLE Reports (
    report_id INT AUTO_INCREMENT PRIMARY KEY,
    reported_by INT,
    listing_id INT,
    reason TEXT,
    status ENUM('PENDING','RESOLVED'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (reported_by) REFERENCES Users(user_id),
    FOREIGN KEY (listing_id) REFERENCES Book_Listings(listing_id)
);

CREATE TABLE Notifications (
    notification_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    title VARCHAR(255),
    message TEXT,
    is_read BOOLEAN,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

CREATE TABLE Subscription_Plans (
    plan_id INT AUTO_INCREMENT PRIMARY KEY,
    plan_name VARCHAR(100) UNIQUE,
    description TEXT,
    monthly_price DECIMAL(10,2),
    yearly_price DECIMAL(10,2),
    max_listings INT,
    featured_listing_limit INT,
    is_active BOOLEAN,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE User_Subscriptions (
    subscription_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    plan_id INT,
    start_date DATE,
    end_date DATE,
    status ENUM('ACTIVE','EXPIRED','CANCELLED'),
    auto_renew BOOLEAN,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id),
    FOREIGN KEY (plan_id) REFERENCES Subscription_Plans(plan_id)
);

CREATE TABLE Subscription_Payments (
    payment_id INT AUTO_INCREMENT PRIMARY KEY,
    subscription_id INT,
    amount DECIMAL(10,2),
    payment_method VARCHAR(50),
    transaction_id VARCHAR(255) UNIQUE,
    payment_status ENUM('SUCCESS','FAILED','PENDING'),
    paid_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (subscription_id) REFERENCES User_Subscriptions(subscription_id)
);

CREATE TABLE Featured_Listings (
    featured_id INT AUTO_INCREMENT PRIMARY KEY,
    listing_id INT,
    start_date DATE,
    end_date DATE,
    status ENUM('ACTIVE','EXPIRED'),
    FOREIGN KEY (listing_id) REFERENCES Book_Listings(listing_id)
);

CREATE TABLE Activity_Log (
    activity_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    activity_type ENUM(
        'REGISTER',
        'LOGIN',
        'BOOK_ADDED',
        'BOOK_UPDATED',
        'BOOK_DELETED',
        'BOOK_PURCHASED',
        'BOOK_RENTED',
        'BOOK_RETURNED',
        'ORDER_PLACED',
        'REVIEW_ADDED',
        'REPORT_CREATED',
        'REPORT_RESOLVED'
    ),
    description VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE SET NULL
);