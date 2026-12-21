+++
title = "VPN Traffic Detection"
slug = "vpn-traffic-research"
date = 2026-12-19T00:00:00+05:30
draft = false
+++

## Problem

Recognizing VPN use in network traffic becomes more complicated when providers support different protocols, transports, and obfuscation modes. A detection method that works in one controlled setup may not behave the same way across commercial services.

My research asks:

- Which observed network flows use VPN protocols?
- What transport and obfuscation modes do commercial VPN providers offer, and how do those modes affect the traffic we observe?
- How reliably can detection methods identify that traffic across different configurations?
- How should we evaluate detection coverage and false positives using controlled experiments and campus traffic?

## Overview

This is my primary MS(R) research at IIT Delhi, ongoing since July 2026. I am advised by Dr. Tarun Mangla and co-advised by Dr. Piyush Kumar Sharma.

The aim is to evaluate VPN traffic detection across protocols and implementations, including the challenges introduced by commercial obfuscation modes.

## My contributions

My focus is OpenVPN and commercial VPN traffic. I have worked across the experiment setup, implementation, and evaluation:

- **Controlled experiments:** Built an OpenVPN client–server testbed and examined traffic over both TCP and UDP using Wireshark.
- **Retina implementation:** Implemented the initial OpenVPN detection baseline in Retina, including packet processing and TCP stream reassembly for protocol parsing.
- **Evaluation:** Ran controlled sessions on the IIT Delhi network to check the baseline across TCP and UDP. I limited the capture scope to a single subnet because of the volume of campus traffic.
- **Commercial provider study:** Worked with NordVPN, Surfshark, ExpressVPN, and Windscribe configurations, using a Raspberry Pi-based test environment. The study includes OpenVPN, ExpressVPN Lightway, and Windscribe Stealth and WStunnel; evaluation in Retina is ongoing.
- **Capture quality investigation:** Examined 908 candidate duplicate frame pairs across three captures, documented the evidence, and reported the issue for follow-up. The root cause has not yet been established.

WireGuard is a parallel research track primarily carried out by my teammate. I supported the investigation and discussions while focusing on OpenVPN and commercial VPN traffic.

## Current status · December 2026

An initial OpenVPN baseline is operational for controlled TCP and UDP sessions. Testing of commercial VPN traffic in Retina is ongoing.

In one approximately one-hour controlled experiment, the baseline detected all 50 generated OpenVPN sessions: 25 TCP and 25 UDP.

> This result applies to known sessions under controlled conditions. The false-positive rate and overall accuracy on general campus traffic have not yet been established.

## Next steps

Continue evaluating detection across provider configurations, broaden the study across VPN protocols and implementations, and consolidate the research findings into a paper.

These notes summarize my January–December 2026 MS(R) progress report. The work is ongoing and the results are preliminary.
