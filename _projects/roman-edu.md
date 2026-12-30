---
layout: page
title: ROMAN-EDU — Modular Autonomous Mobile Robot
description: A modular robot and simulation platform for hands-on robotics and automation education.
img: assets/img/projects/roman-edu/r80.png
importance: 1
category: ROMAN
project_showcase: true
---

<div class="project-detail" markdown="1">

<div class="project-hero">
<div>
<p class="project-eyebrow">ROMAN-EDU · Robotics education</p>
<p class="project-intro-zh">面向机器人与自动化教学的模块化移动平台，结合实车和仿真，让学生把路线规划、控制算法与真实反馈联系起来。</p>
<p class="project-intro-en">A modular mobile platform for robotics education, pairing physical hardware with simulation to connect route planning, control and real-world feedback.</p>
</div>
<figure class="project-hero__image">
<img src="{{ '/assets/img/projects/roman-edu/r80.png' | relative_url }}" alt="R80 教学机器人平台 / R80 teaching robot platform" loading="eager">
</figure>
</div>

<section class="project-video" aria-labelledby="project-video-title">
<h2 id="project-video-title">视频演示 / Video demonstration</h2>
<div class="project-video__frame">
<iframe src="https://player.bilibili.com/player.html?bvid=BV1mc26zoEKf&page=1" title="ROMAN-EDU project demonstration on Bilibili" loading="lazy" allowfullscreen></iframe>
</div>
</section>

## 项目工作 / Project work

<ul class="project-facts">
<li><strong>模块化平台 / Modular hardware</strong><br>已搭建原型机及 S50、R80 和 ASNav 相关硬件。车架设计尽量将主要部件布置在同一层，便于拆装和检查线缆。 / Prototype, S50, R80 and ASNav hardware has been built, with major components arranged for easier maintenance and cable inspection.</li>
<li><strong>仿真与控制 / Simulation and control</strong><br>Gazebo 提供机器人模型和实验场景，RViz 显示传感器数据与位姿；Windows 控制软件和网页界面用于查看状态与执行任务。 / Gazebo provides robot models and test environments, RViz displays sensor data and pose, and desktop and web interfaces support task execution.</li>
<li><strong>路径跟随 / Path following</strong><br>已初步试验模型预测控制（MPC）与 RAMSETE，并探索物体扫描和三维重建。定位估计车体位姿，控制器计算速度指令，底盘回报轮速与状态以供后续修正。 / Initial trials have explored MPC, RAMSETE, object scanning and 3D reconstruction. Pose estimates and wheel feedback support iterative motion control.</li>
</ul>

<div class="project-gallery">
<figure><img src="{{ '/assets/img/projects/roman-edu/ramsete.png' | relative_url }}" alt="RAMSETE 路径跟随控制结构与原型机 / RAMSETE path-following architecture and prototype" loading="lazy"><figcaption>路径跟随控制结构 / Path-following control architecture</figcaption></figure>
<figure><img src="{{ '/assets/img/projects/roman-edu/control-loop.png' | relative_url }}" alt="从雷达观测到轮速反馈的控制过程 / Control loop from LiDAR observations to wheel feedback" loading="lazy"><figcaption>定位、控制与底盘反馈 / Localisation, control and base feedback</figcaption></figure>
</div>

## 教学方向 / Teaching applications

平台面向课程实验、毕业设计和竞赛。升降作业、自动回充对接与碰撞检测是可扩展的教学方向。

The platform is intended for coursework, capstone projects and competitions. Lifting, automatic charging docks and collision detection are possible extensions for teaching exercises.

<p class="project-team"><strong>团队 / Team:</strong> 段凯、徐畅、高博瀚、刘沛奇、董心悦、张朴泽、李耀鸿。 / Duan Kai, Xu Chang, Gao Bohan, Liu Peiqi, Dong Xinyue, Zhang Puze and Li Yaohong.</p>

</div>
