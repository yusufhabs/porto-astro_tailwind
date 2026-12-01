---
title: "App Pegawai: HR & Attendance Management"
description: "Laravel 11 web application for managing employees, departments, job positions, daily attendance, and payroll with Admin and Staff roles."
category: "it"
tags: ["Laravel 11", "PHP", "Tailwind CSS", "MySQL"]
image: "/images/app-pegawai-dashboard.png"
gallery:
  - src: "/images/app-pegawai-employees.png"
    caption: "Employee Data Page (DataTables CRUD)"
year: "2025"
order: 2
---

## Overview
An employee management and attendance web application built with **Laravel 11** (`PHP ^8.2`), Blade templates, **Tailwind CSS**, and Vite.

## Key Features
- **Authentication & Role Separation:** Login, forgot/reset password flows, and route access control for `admin` and `staff` roles.
- **Master Data Management (Admin):** Create user accounts together with employee profiles, and manage employee records, departments, and job positions (`positions`).
- **Attendance & Payroll:** Admins have full control over attendance records and payroll, while Staff members can log daily attendance and check their personal attendance history and payslips.

## Database Structure
Built with relational schemas using Laravel Migrations covering `users` (role-based), `departments`, `positions`, `employees`, `attendance`, and `salaries`.
