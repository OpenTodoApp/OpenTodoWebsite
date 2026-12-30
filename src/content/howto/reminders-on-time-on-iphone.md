---
title: Get reminders on time in the iPhone app
query: iphone reminders on time
summary: Set a reminder on your computer and your iPhone rings when it is due, even with the app closed. Two switches turn it on.
lastReviewed: 2026-12-30
sources: [/docs/push-relay/, /docs/ios-app/, /docs/e2ee/]
group: Phone and notifications
minutes: 2
order: 21
related: [set-a-reminder, reminders-not-arriving-on-iphone]
---
The iPhone app keeps your reminders on the phone. One you set on your computer while the app is closed can come late, because the phone has not heard of it yet. With these two switches your server wakes the phone in time. [Reminders on time on iPhone](/docs/push-relay/#reminders-on-time-on-iphone)

## What you need

<!-- no-claim -->
- The OpenTodo app from the App Store, signed in to your server. If you added OpenTodo to the home screen from Safari instead, follow [reminders on your phone](/learn/library/how-tos/reminders-on-your-phone/).
- OpenTodo 1.34 or later, both on your server and as the app on your iPhone.
- The owner of the server, for the first step. That may be you.

## Steps

1. **The owner, once for the server:** open **Settings → Notifications → Delivery channels → iPhone app** and turn on **Push through OpenTodo's relay**. [Turn it on](/docs/push-relay/#turn-it-on)

   <picture><source srcset="/docs/images/settings-iphone-push-dark.webp" media="(prefers-color-scheme: dark)"><img src="/docs/images/settings-iphone-push-light.webp" alt="The iPhone app card under Delivery channels, with the switch Push through OpenTodo's relay." width="1170" height="250" loading="lazy" decoding="async"></picture>

2. **You, on each iPhone:** in the app, open **Settings → Notifications** and turn on **Deliver on time**. Allow notifications if iOS asks. [Turn it on](/docs/push-relay/#turn-it-on)
3. **Try it:** close the app, then on your computer give a task a reminder a few minutes from now. Your iPhone rings when it is due. [What to expect](/docs/push-relay/#what-to-expect)

## Who sees what

Only Apple can wake an iPhone app, so your server asks a small relay run by the OpenTodo project, and the relay asks Apple. Neither ever sees a task, a title or your account. The relay does see your server's IP address, and Apple sees that OpenTodo woke your iPhone. [Who sees what](/docs/push-relay/#who-sees-what)

Your iPhone then asks your own server what is due. It shows the task's name only if **Include task titles** is on, and never with end-to-end encryption. [Who sees what](/docs/push-relay/#who-sees-what)

## If it does not work

- **There is no "Deliver on time" switch:** the owner has not done step 1 yet, or the app on your iPhone is older than 1.34. [Turn it on](/docs/push-relay/#turn-it-on)
- **It says only that something is due:** turn on **Include task titles**. With end-to-end encryption, or a login wall in front of your server, the name stays hidden; a login wall can let one address pass. [Behind a login wall](/docs/push-relay/#behind-a-login-wall)
- **Many reminders close together:** at most 4 an hour and 24 a day come this way on each iPhone. After that the phone's own schedule carries on. [What to expect](/docs/push-relay/#what-to-expect)
