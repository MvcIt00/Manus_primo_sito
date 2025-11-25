CREATE TABLE `blogPosts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(200) NOT NULL,
	`slug` varchar(200) NOT NULL,
	`content` text,
	`excerpt` text,
	`author` varchar(100),
	`category` varchar(100),
	`tags` text,
	`image` varchar(255),
	`published` boolean DEFAULT false,
	`publishedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `blogPosts_id` PRIMARY KEY(`id`),
	CONSTRAINT `blogPosts_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `bookings` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int,
	`email` varchar(320) NOT NULL,
	`phone` varchar(20) NOT NULL,
	`name` varchar(100) NOT NULL,
	`company` text,
	`serviceType` enum('rental','sale','maintenance','course','trial','quote') NOT NULL,
	`productId` int,
	`cityId` int,
	`startDate` timestamp,
	`endDate` timestamp,
	`status` enum('pending','confirmed','completed','cancelled') DEFAULT 'pending',
	`message` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `bookings_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `brands` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`slug` varchar(100) NOT NULL,
	`description` text,
	`logo` varchar(255),
	`website` varchar(255),
	`isMainBrand` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `brands_id` PRIMARY KEY(`id`),
	CONSTRAINT `brands_name_unique` UNIQUE(`name`),
	CONSTRAINT `brands_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `cities` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`slug` varchar(100) NOT NULL,
	`province` varchar(100),
	`region` varchar(100),
	`isMainLocation` boolean DEFAULT false,
	`description` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `cities_id` PRIMARY KEY(`id`),
	CONSTRAINT `cities_name_unique` UNIQUE(`name`),
	CONSTRAINT `cities_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `contacts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`email` varchar(320) NOT NULL,
	`phone` varchar(20),
	`company` text,
	`subject` varchar(200),
	`message` text,
	`formType` enum('contact','quote','trial','course','other') DEFAULT 'contact',
	`status` enum('new','read','responded','archived') DEFAULT 'new',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `contacts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `courseEnrollments` (
	`id` int AUTO_INCREMENT NOT NULL,
	`courseId` int NOT NULL,
	`userId` int,
	`email` varchar(320) NOT NULL,
	`name` varchar(100) NOT NULL,
	`phone` varchar(20),
	`company` text,
	`status` enum('pending','confirmed','completed','cancelled') DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `courseEnrollments_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `courses` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(200) NOT NULL,
	`slug` varchar(200) NOT NULL,
	`description` text,
	`duration` int,
	`price` int,
	`cityId` int,
	`startDate` timestamp,
	`endDate` timestamp,
	`maxParticipants` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `courses_id` PRIMARY KEY(`id`),
	CONSTRAINT `courses_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `productCategories` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`slug` varchar(100) NOT NULL,
	`description` text,
	`icon` varchar(100),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `productCategories_id` PRIMARY KEY(`id`),
	CONSTRAINT `productCategories_name_unique` UNIQUE(`name`),
	CONSTRAINT `productCategories_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `products` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(200) NOT NULL,
	`slug` varchar(200) NOT NULL,
	`description` text,
	`categoryId` int NOT NULL,
	`brandId` int NOT NULL,
	`liftCapacity` int,
	`maxHeight` int,
	`fuelType` enum('electric','diesel','hybrid','other'),
	`rentalPrice` int,
	`salePrice` int,
	`usedPrice` int,
	`isNew` boolean DEFAULT true,
	`isUsed` boolean DEFAULT false,
	`isAvailable` boolean DEFAULT true,
	`image` varchar(255),
	`images` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `products_id` PRIMARY KEY(`id`),
	CONSTRAINT `products_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `serviceCategories` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(100) NOT NULL,
	`slug` varchar(100) NOT NULL,
	`description` text,
	`icon` varchar(100),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `serviceCategories_id` PRIMARY KEY(`id`),
	CONSTRAINT `serviceCategories_name_unique` UNIQUE(`name`),
	CONSTRAINT `serviceCategories_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `testimonials` (
	`id` int AUTO_INCREMENT NOT NULL,
	`clientName` varchar(100) NOT NULL,
	`company` text,
	`content` text NOT NULL,
	`rating` int,
	`image` varchar(255),
	`videoUrl` varchar(255),
	`featured` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `testimonials_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` ADD `phone` varchar(20);--> statement-breakpoint
ALTER TABLE `users` ADD `company` text;--> statement-breakpoint
CREATE INDEX `slugIdx` ON `blogPosts` (`slug`);--> statement-breakpoint
CREATE INDEX `publishedIdx` ON `blogPosts` (`published`);--> statement-breakpoint
CREATE INDEX `userIdx` ON `bookings` (`userId`);--> statement-breakpoint
CREATE INDEX `productIdx` ON `bookings` (`productId`);--> statement-breakpoint
CREATE INDEX `cityIdx` ON `bookings` (`cityId`);--> statement-breakpoint
CREATE INDEX `statusIdx` ON `bookings` (`status`);--> statement-breakpoint
CREATE INDEX `statusIdx` ON `contacts` (`status`);--> statement-breakpoint
CREATE INDEX `emailIdx` ON `contacts` (`email`);--> statement-breakpoint
CREATE INDEX `courseIdx` ON `courseEnrollments` (`courseId`);--> statement-breakpoint
CREATE INDEX `userIdx` ON `courseEnrollments` (`userId`);--> statement-breakpoint
CREATE INDEX `categoryIdx` ON `products` (`categoryId`);--> statement-breakpoint
CREATE INDEX `brandIdx` ON `products` (`brandId`);--> statement-breakpoint
CREATE INDEX `slugIdx` ON `products` (`slug`);