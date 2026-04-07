---
title: "Lösenord och kontosäkerhet"
section: "skydda-dig"
order: 9
description: "Lösenordshanterare, unika lösenord och tvåfaktorsautentisering. De tre sakerna som gör mest skillnad."
infografik: "losenord-och-kontosakerhet.png"
draft: true
lastUpdated: 2026-04-07
---

Du har förmodligen ett bra lösenord. Det är inte problemet. Problemet är att du använder det på fjorton ställen.

När en tjänst läcker sin användardatabas hamnar din e-postadress och ditt lösenord i en lista som säljs vidare. Det händer regelbundet, ofta utan att du informeras. Angriparen behöver inte knäcka någonting. Kombinationen testas automatiskt mot Gmail, Facebook, din bank, ditt jobbkonto. Om lösenordet är detsamma överallt faller alla konton samtidigt. Det är inte ett lösenordsproblem, det är ett återanvändningsproblem.

Konsekvensen är obekväm men enkel: varje tjänst behöver ett eget lösenord. Inte en variation på samma tema. Inte "Sommar2024!" på ett ställe och "Sommar2024?" på ett annat. Helt separata lösenord, utan mönster.

## Lösenordshanterare

Ingen människa kan komma ihåg fyrtio unika lösenord. Det behöver du inte heller. En lösenordshanterare lagrar alla dina lösenord krypterat bakom ett enda huvudlösenord. Du kommer ihåg ett. Programmet sköter resten.

Det fungerar konkret så här: när du skapar ett konto genererar lösenordshanteraren ett långt, slumpmässigt lösenord åt dig. När du loggar in fyller den i det automatiskt. Du ser aldrig lösenordet, och det behöver du inte. Det är poängen.

[Bitwarden](https://bitwarden.com/) är gratis, öppen källkod, och fungerar på alla plattformar. Installationen tar ungefär tio minuter. Den viktigaste stunden är den när du byter lösenord på dina mest kritiska konton: e-post, bank, sociala medier. Resten kan du migrera successivt, i takt med att du loggar in.

## Tvåfaktorsautentisering

Ett lösenord är en faktor: något du vet. Tvåfaktorsautentisering, 2FA, lägger till en andra: något du har. Även om någon får tag på ditt lösenord genom [nätfiske](/skydda-dig/natfiske) eller [social manipulation](/skydda-dig/social-manipulation), saknar de den andra faktorn.

SMS-baserad 2FA skickar en engångskod till ditt telefonnummer. Det är bättre än ingenting, men sårbart. Telefonnummer kan kapas genom så kallad SIM-swapping. App-baserad 2FA, genererar koder lokalt i en app som Google Authenticator eller Aegis. Koden lämnar aldrig din enhet, vilket gör den väsentligt säkrare.

Du använder redan tvåfaktorsautentisering utan att tänka på det. BankID kräver både att du vet din kod och att du har din enhet. Det är 2FA. Att slå på samma princip för dina övriga konton är inte en ny vana, det är en utvidgning av en du redan har.

## Femton minuter

Det viktigaste du kan göra för din digitala säkerhet tar en kvart. Installera en lösenordshanterare. Byt lösenord på dina tre viktigaste konton. Slå på 2FA där det erbjuds. Resten är underhåll, inte arbete.

De flesta attacker lyckas inte för att de är avancerade. De lyckas för att ett lösenord återanvändes.
