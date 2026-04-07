---
title: "Skadliga länkar"
section: "skydda-dig"
order: 2
description: "Hur du läser en URL innan du klickar, och vad som döljer sig bakom en till synes oskyldig länk."
infografik: "skadliga-lankar.png"
draft: true
lastUpdated: 2026-04-07
---

En QR-kod är en länk i förklädnad. Det har vi [redan konstaterat](/skydda-dig/qr-koder). Men insikten sträcker sig längre än till klistermärken på parkeringsautomater. Varje länk du klickar på, i ett mejl, ett SMS, en annons, ett sökresultat, är en instruktion till din webbläsare att besöka en specifik adress. Frågan är om du kan läsa adressen innan du följer den.

## Så fungerar en URL

En URL har fyra delar som spelar roll:

**Protokollet**, `https://`, talar om att anslutningen är krypterad. Det betyder att ingen kan avlyssna trafiken mellan dig och servern. Det betyder inte att servern är pålitlig. En bedrägerisajt kan ha `https` precis lika enkelt som din bank.

**Domänen**, till exempel `tillit.se`, är adressen du faktiskt besöker. Det är den enda delen av URL:en som inte kan manipuleras utan att ägaren har kontroll över den. Allt före domänen (underdomäner) och allt efter den (sökväg, parametrar) kan se ut hur som helst.

**Sökvägen**, `/skydda-dig/skadliga-lankar`, pekar på en specifik sida inom domänen.

**Parametrarna**, allt efter `?`, skickar data till servern. De kan innehålla spårningsinformation, omdirigeringar, eller ingenting alls.

Din blick ska alltid börja vid domänen. Resten är kontext.

## Tre sätt att dölja destinationen

**Bokstäver som ser likadana ut.** Bokstaven `а` i det kyrilliska alfabetet ser identisk ut med det latinska `a` på skärmen. Det gör att `bаnken.se` och `banken.se` kan vara helt olika sajter. Samma princip gäller siffran `0` och bokstaven `O`, eller `rn` som i snabb läsning blir `m`. Du behöver inte memorera teckentabeller. Men du behöver veta att visuell likhet inte är teknisk likhet.

**Långa URL:er.** En adress som `sakerhet-banken.se.inloggning-verifiering.example.com/konto` ser ut att tillhöra en bank. Den tillhör `example.com`. Domänen är det som står direkt före det första ensamma snedstrecket, inte det som kommer först. Bedragare packar trovärdiga ord i underdomäner och sökvägar för att dra blicken åt fel håll.

**URL-förkortare.** Tjänster som `bit.ly` eller `tinyurl.com` ersätter hela adressen med en kort kod. Du ser ingen domän, ingen sökväg, inga parametrar. Bara ett löfte om att det nog leder rätt. En förkortad länk i ett [nätfiskemejl](/skydda-dig/natfiske) tar bort det enda verktyg du hade: möjligheten att läsa vart du är på väg.

## Att läsa före du klickar

Det finns en enkel vana som fungerar i alla tre fallen. Håll muspekaren över länken utan att klicka. Titta i webbläsarens nedre vänstra hörn. Där visas den faktiska adressen. På mobilen kan du hålla fingret på länken tills en förhandsvisning dyker upp.

Ställ sedan en fråga: känner du igen domänen? Inte orden i URL:en, utan domänen. Om svaret är nej, eller om domänen är lång och komplex, finns det ingen anledning att klicka. Du kan alltid navigera till tjänsten själv genom att skriva adressen direkt i webbläsaren.

Det här är inte en teknik för säkerhetsexperter. Det är en läsfärdighet, samma sorts som att kontrollera avsändaren på ett brev innan du öppnar det. Skillnaden är att vi aldrig lärde oss att göra det med länkar, för länge såg de ut att ta hand om sig själva.
