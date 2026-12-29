---
layout: page
title: E3D — Multimodal 3D Environmental Sensing
description: Combine quadruped surveys and handheld scans to map obstructed outdoor spaces.
img: assets/img/projects/e3d/d1-edu.webp
importance: 1
category: ENVxD
project_showcase: true
---

<div class="project-detail" markdown="1">

<div class="project-hero">
<div>
<p class="project-eyebrow">E3D · Field robotics</p>
<p class="project-intro-zh">四足机器人沿路线连续巡检，手持扫描仪补扫遮挡区域，再利用重叠表面将两次扫描对齐。</p>
<p class="project-intro-en">A quadruped surveys the route while a handheld scanner fills occluded areas. Shared surfaces help align the scans.</p>
</div>
<figure class="project-hero__image">
<img src="{{ '/assets/img/projects/e3d/d1-edu.webp' | relative_url }}" alt="搭载传感器的 D1 EDU 四足机器人 / D1 EDU quadruped carrying its sensors" loading="eager">
</figure>
</div>

## 项目工作 / Project work

<ul class="project-facts">
<li><strong>移动巡检 / Mobile survey</strong><br>已在智元 D1 EDU 上搭建传感器平台并开展联合采集与定位建图实验。Livox MID-360S 提供点云和惯性数据，Orbbec Gemini 336L 采集彩色与深度图像，RTK 提供室外定位参考；Jetson Orin Nano 运行 ROS 2 与 FAST-LIO2。 / A D1 EDU sensor rig supports joint capture, localisation and mapping trials using Livox MID-360S, Orbbec Gemini 336L, RTK, ROS 2 and FAST-LIO2.</li>
<li><strong>环境数据 / Environmental data</strong><br>设计将温湿度、颗粒物读数按时间戳关联到路线，并由 MQTT 传送至监控端。 / The design associates temperature, humidity and particle readings with the route by timestamp and sends them to a dashboard over MQTT.</li>
<li><strong>手持补扫 / Handheld scanning</strong><br>已选定 RoboSense Airy 激光雷达和全局快门相机；双目采集、离线轨迹估计、点云拼接与着色仍属计划工作。 / A RoboSense Airy LiDAR and global-shutter cameras have been selected. Stereo capture, trajectory estimation and point-cloud processing remain planned.</li>
</ul>

<div class="project-gallery">
<figure><img src="{{ '/assets/img/projects/e3d/inspection-system.webp' | relative_url }}" alt="巡检监控系统结构 / Inspection and monitoring system overview" loading="lazy"><figcaption>环境感知与监控系统 / Sensing and monitoring system</figcaption></figure>
<figure><img src="{{ '/assets/img/projects/e3d/scanner-hardware.png' | relative_url }}" alt="手持扫描仪拟用硬件 / Proposed handheld scanner hardware" loading="lazy"><figcaption>手持补扫方案的相机与雷达 / Camera and LiDAR for handheld scans</figcaption></figure>
</div>

## 后续验证 / Next steps

自主巡检与避障正在开发中；后续验证将覆盖航点到达、绕障、通道封堵停车及数据完整性。

Autonomous inspection and obstacle avoidance are under development. Planned validation covers waypoint arrival, obstacle bypass, stopping at blocked passages and data integrity.

<p class="project-team"><strong>团队 / Team:</strong> 刘莹莉、肖梦茹、黄俊志、张思焱、周进翔、董庆国、梁珍妮、邢诏怡、孙雅。 / Liu Yingli, Xiao Mengru, Huang Junzhi, Zhang Siyan, Zhou Jinxiang, Dong Qingguo, Liang Zhenni, Xing Zhaoyi and Sun Ya.</p>

</div>
