---
layout: page
title: E3D — Multimodal 3D Environmental Sensing
description: Combine quadruped surveys and handheld scans to map obstructed outdoor spaces.
img: assets/img/projects/e3d/d1-edu.webp
importance: 1
category: ENVxD
---

**三维环境多模态感知系统 / Multimodal 3D environmental sensing**

路边车辆等障碍物会遮挡树池和路缘。E3D 让四足机器人沿路线连续巡检，并规划使用手持扫描仪补扫遮挡区域，再利用两次扫描中共同可见的表面进行对齐。

Parked vehicles and other obstacles can hide tree pits and kerbs. E3D uses a quadruped for continuous route surveys and proposes a handheld scanner for occluded areas. Shared surfaces between scans can then be used for alignment.

![搭载传感器的 D1 EDU 四足机器人 / D1 EDU quadruped carrying its sensors]({{ '/assets/img/projects/e3d/d1-edu.webp' | relative_url }})

### 项目工作 / Project work

- **移动巡检 / Mobile survey:** 已在智元 D1 EDU 上搭建传感器平台并开展联合采集与定位建图实验。Livox MID-360S 提供点云和惯性数据，Orbbec Gemini 336L 采集彩色与深度图像，RTK 提供室外定位参考；Jetson Orin Nano 运行 ROS 2 与 FAST-LIO2。 / A sensor rig has been built on the D1 EDU for joint capture, localisation and mapping trials. A Livox MID-360S supplies point clouds and inertial data, an Orbbec Gemini 336L captures colour and depth, RTK provides an outdoor reference, and a Jetson Orin Nano runs ROS 2 and FAST-LIO2.
- **环境数据 / Environmental data:** 设计将温湿度、颗粒物读数按时间戳关联到路线，并由 MQTT 传送至监控端。 / The design associates temperature, humidity and particle readings with the route by timestamp and sends them to a dashboard over MQTT.
- **手持补扫 / Handheld scanning:** 已选定 RoboSense Airy 激光雷达和全局快门相机，双目采集及离线轨迹估计、点云拼接与着色仍属计划工作。 / A RoboSense Airy LiDAR and global-shutter cameras have been selected. Stereo capture, offline trajectory estimation, point-cloud merging and colourisation remain planned work.

![巡检监控系统结构 / Inspection and monitoring system overview]({{ '/assets/img/projects/e3d/inspection-system.webp' | relative_url }})

自主巡检与避障正在开发中；后续验证将覆盖航点到达、绕障、通道封堵停车及数据完整性。

Autonomous inspection and obstacle avoidance are under development. Planned validation covers waypoint arrival, obstacle bypass, stopping at blocked passages and data integrity.

![手持扫描仪拟用硬件 / Proposed handheld scanner hardware]({{ '/assets/img/projects/e3d/scanner-hardware.png' | relative_url }})

**团队 / Team:** 刘莹莉、肖梦茹、黄俊志、张思焱、周进翔、董庆国、梁珍妮、邢诏怡、孙雅。 / Liu Yingli, Xiao Mengru, Huang Junzhi, Zhang Siyan, Zhou Jinxiang, Dong Qingguo, Liang Zhenni, Xing Zhaoyi and Sun Ya.
