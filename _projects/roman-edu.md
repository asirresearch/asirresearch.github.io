---
layout: page
title: ROMAN-EDU — Modular Autonomous Mobile Robot
description: A modular robot and simulation platform for hands-on robotics and automation education.
img: assets/img/projects/roman-edu/r80.png
importance: 1
category: ROMAN
---

**教学用复合式自主移动机器人平台 / A modular autonomous mobile robot for teaching**

ROMAN-EDU 为机器人与自动化教学提供可维护的实车平台及配套仿真环境。学生可先规划和测试路线，再将任务部署到实车，并比较位姿估计、控制指令与轮速反馈。

ROMAN-EDU provides robotics and automation courses with a serviceable mobile robot and a companion simulation environment. Students can plan and test routes before running them on hardware, then compare pose estimates, control commands and wheel feedback.

![R80 教学机器人平台 / R80 teaching robot platform]({{ '/assets/img/projects/roman-edu/r80.png' | relative_url }})

### 项目工作 / Project work

- **模块化平台 / Modular hardware:** 已搭建原型机及 S50、R80 和 ASNav 相关硬件。车架设计尽量将主要部件布置在同一层，便于拆装和检查线缆。 / Prototype, S50, R80 and ASNav hardware has been built. Major components are arranged on a common level where possible to simplify maintenance and cable inspection.
- **仿真与控制 / Simulation and control:** Gazebo 提供机器人模型和实验场景，RViz 显示传感器数据与位姿；Windows 控制软件和网页界面用于查看状态与执行任务。 / Gazebo provides robot models and test environments, while RViz displays sensor data and pose. A Windows application and web interface support status monitoring and task execution.
- **路径跟随 / Path following:** 已初步试验模型预测控制（MPC）与 RAMSETE，并探索物体扫描和三维重建。定位估计车体位姿，控制器计算速度指令，底盘回报轮速与状态以供后续修正。 / Initial trials have explored model predictive control (MPC), RAMSETE, object scanning and 3D reconstruction. Localisation estimates pose, a controller calculates velocity commands, and wheel-speed and status feedback support subsequent corrections.

![RAMSETE 路径跟随控制结构与原型机 / RAMSETE path-following architecture and prototype]({{ '/assets/img/projects/roman-edu/ramsete.png' | relative_url }})

平台面向课程实验、毕业设计和竞赛。升降作业、自动回充对接与碰撞检测是可扩展的教学方向。

The platform is intended for coursework, capstone projects and competitions. Lifting, automatic charging docks and collision detection are possible extensions for teaching exercises.

![从雷达观测到轮速反馈的控制过程 / Control loop from LiDAR observations to wheel feedback]({{ '/assets/img/projects/roman-edu/control-loop.png' | relative_url }})

**团队 / Team:** 段凯、徐畅、高博瀚、刘沛奇、董心悦、张朴泽、李耀鸿。 / Duan Kai, Xu Chang, Gao Bohan, Liu Peiqi, Dong Xinyue, Zhang Puze and Li Yaohong.
