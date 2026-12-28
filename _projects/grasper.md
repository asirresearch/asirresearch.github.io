---
layout: page
title: GRASPER — Greenhouse Grape Harvesting Robot
description: Coordinate mobile-base positioning and robotic grasping for greenhouse grape harvesting.
img: assets/img/projects/grasper/mobile-robot.jpg
importance: 1
category: GRASPER
---

**温室葡萄移动采摘机器人 / Mobile robot for greenhouse grape harvesting**

GRASPER 协调移动底盘的停车位置、朝向与机械臂抓取动作，研究如何在狭窄葡萄架通道中可靠采摘并装篮。

GRASPER coordinates the mobile base's stopping position and heading with the arm's grasping motion to pick and collect grapes in narrow greenhouse aisles.

![机器人在室内模拟葡萄架旁作业 / Robot working beside an indoor mock trellis]({{ '/assets/img/projects/grasper/mobile-robot.jpg' | relative_url }})

### 项目工作 / Project work

- **底盘与导航 / Mobility and navigation:** 软件适配三轮全向、麦克纳姆轮和差速轮底盘，配置了 **10 个位置与朝向可单独调整的采摘点**。 / The software supports three-wheel omnidirectional, Mecanum and differential-drive bases, with **10 picking points whose positions and headings can be adjusted independently**.
- **目标识别与抓取 / Detection and grasping:** YOLO 检测彩色图像中的果串，Orbbec 深度相机提供距离；手眼标定将目标转换到机械臂坐标系，以判断可达性。抓取后系统复查原位置，再将果串送至果篮。 / YOLO detects bunches in colour images, while an Orbbec depth camera provides range. Hand–eye calibration maps targets into arm coordinates for reachability checks. After grasping, the system checks the original location and moves the bunch to the basket.
- **室内验证 / Indoor trials:** 已在模拟葡萄架上完成单串视觉抓取，并实现多点采摘、抓后复检和返航流程；每个点最多执行三轮检测与抓取。 / Vision-guided picking of a single artificial bunch has been demonstrated on an indoor trellis, alongside multi-stop picking, post-grasp checks and return-to-base routines, with up to three detection and grasp cycles per stop.

![机械臂夹持模拟果串 / Arm holding an artificial grape bunch]({{ '/assets/img/projects/grasper/gripper.jpg' | relative_url }})

网页端可汇总多台机器人状态。后续工作包括分区采摘、共享狭窄通道的错峰通行，以及未完成任务的接替。

The web dashboard can display the status of multiple robots. Planned work includes row assignments, scheduling shared narrow aisles and handing unfinished tasks to another robot.

![机器人地图、相机画面与采摘进度界面 / Map, camera feed and picking progress dashboard]({{ '/assets/img/projects/grasper/dashboard.jpg' | relative_url }})

**团队 / Team:** 徐畅（项目负责人）；张朴泽、李耀鸿、杜宇轩、任师锐、杜俊哲。 / Xu Chang (project lead); Zhang Puze, Li Yaohong, Du Yuxuan, Ren Shirui and Du Junzhe.
