+++
title = "Video-Conferencing Application Monitoring"
slug = "vca-monitoring"
date = 2026-07-31T00:00:00+05:30
draft = false
+++

## Problem

Teams and Google Meet calls can suffer from low frame rates, jitter, and packet loss. For a campus network, the challenge is to monitor those performance signals in real time and make them useful for diagnosing call quality.

This project aimed to build a network monitoring pipeline that could identify media streams, extract relevant metrics, and make the results available through a live dashboard.

## Overview

From March to July 2026, I contributed to a collaborative video-conferencing application monitoring project under Dr. Tarun Mangla at IIT Delhi. The project was part of a CSE M.Tech. student's MTP.

The goal was to develop a real-time Quality of Experience estimation system for Microsoft Teams and Google Meet on the IIT Delhi network.

## My contributions

I worked on the monitoring pipeline from packet processing through to deployment:

- **Packet capture and parsing:** Helped develop and test Rust components in Retina, particularly for distinguishing RTP packets from other UDP traffic.
- **Stream and session identification:** Worked on identifying media streams and sessions so that performance metrics could be associated with the right traffic.
- **Metric extraction:** Analyzed packet headers and extracted bitrate, frame rate, jitter, and packet-loss metrics.
- **Deployment work:** Worked with the live pipeline, including InfluxDB for storing time-series metrics and Grafana for viewing network and media performance.

This was a collaborative project. My contribution was to the capture, parsing, measurement, and deployment work rather than sole ownership of the system.

## Deployment

During June and July, I worked with the real-time monitoring pipeline, including InfluxDB for time-series metric storage and Grafana for visualization of network and media performance.

The team completed and deployed the system on the IIT Delhi network in July 2026.

## What I took forward

This work gave me practical experience in high-performance packet processing, protocol analysis, and operating a monitoring pipeline. I subsequently applied that experience to my VPN research.

These notes summarize the project as described in my January–December 2026 MS(R) progress report.
