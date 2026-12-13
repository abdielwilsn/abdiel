---
id: c4e7f1a2-5d6b-4c8e-a9f3-0b1d2e3f4a6c
title: Laravel Stubber: Artisan Commands for Services, Actions and Vue Components
date: Sun Dec 13 2026
duration: 3 min
categories: laravel, tools
---

Hi reader. Laravel's `make:` commands are one of my favourite things about the framework. `make:model`, `make:controller`, `make:request`: one line and the file is there, in the right folder, with the right namespace.

But the way I structure apps, most of my code doesn't live in those files. I keep controllers thin and put business logic in **service classes** and single-purpose **action classes**, and on the frontend I write a lot of **Vue components**. Laravel has no `make:` command for any of those, so I kept creating them by hand: new file, type the namespace, type the class name, copy a constructor from somewhere else. Small, but it adds up.

So I built **Laravel Stubber**, a small package that adds the commands I was missing.

### The commands

```bash
php artisan make:service User
# creates app/Services/UserService.php in the App\Services namespace

php artisan make:action CreateInvoice
# creates a new action class in App\Actions

php artisan make:vue UserCard
# creates a Vue component in resources/js/Components
```

Each one generates the file from a stub template, the same way Laravel's own `make:` commands do, so the files are consistent across the whole project.

### Installing it

```bash
composer global require wilsn/laravel-stubber:dev-main
```

The package is on [Packagist](https://packagist.org/packages/wilsn/laravel-stubber) and the source is on [GitHub](https://github.com/abdielwilsn/laravel-stubber).

### Why services and actions?

If you haven't tried this structure: a controller should only take the request, hand it to the code that does the work, and return a response. The work itself goes in a service (for example `InvoiceService`, which groups related operations) or an action (for example `CreateInvoice`, which does exactly one thing). Your logic becomes easy to test without HTTP, easy to reuse from a job or a console command, and your controllers stay short enough to read at a glance.

Laravel Stubber just removes the friction of creating those files, so I actually follow the pattern instead of cutting corners when I'm in a hurry.

### What's next

It's a small tool and it does what I need today. If there's a file type you create by hand all the time, open an issue on GitHub and I'll consider adding a command for it.
