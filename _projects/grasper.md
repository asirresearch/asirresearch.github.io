---
layout: page
title: GRASPER — Greenhouse Grape Harvesting Robot
description: Coordinate mobile-base positioning and robotic grasping for greenhouse grape harvesting.
img: assets/img/projects/grasper/mobile-robot.jpg
importance: 1
category: ROMAN
project_showcase: true
---

<div class="project-detail" markdown="1">

<div class="project-hero">
<div>
<p class="project-eyebrow">GRASPER · Agricultural robotics</p>
<p class="project-intro-zh">协调移动底盘的停车位置、朝向与机械臂动作，在狭窄葡萄架通道中完成采摘与装篮。</p>
<p class="project-intro-en">Coordinate the robot's position and heading with arm motion to pick and collect grapes in narrow greenhouse aisles.</p>
</div>
<figure class="project-hero__image">
<img src="{{ '/assets/img/projects/grasper/mobile-robot.jpg' | relative_url }}" alt="机器人在室内模拟葡萄架旁作业 / Robot working beside an indoor mock trellis" loading="eager">
</figure>
</div>

<section class="project-video" aria-labelledby="project-video-title">
<h2 id="project-video-title">视频演示 / Video demonstration</h2>
<div class="project-video__frame">
<iframe src="https://player.bilibili.com/player.html?bvid=BV1mc26zoEug&page=1" title="GRASPER project demonstration on Bilibili" loading="lazy" allowfullscreen></iframe>
</div>
</section>

## 项目工作 / Project work

<ul class="project-facts">
<li><strong>底盘与导航 / Mobility and navigation</strong><br>软件适配三轮全向、麦克纳姆轮和差速轮底盘，配置了 <strong>10 个位置与朝向可单独调整的采摘点</strong>。 / The software supports three-wheel omnidirectional, Mecanum and differential-drive bases, with <strong>10 independently configurable picking points</strong>.</li>
<li><strong>目标识别与抓取 / Detection and grasping</strong><br>YOLO 检测彩色图像中的果串，Orbbec 深度相机提供距离；手眼标定将目标转换到机械臂坐标系，以判断可达性。抓取后系统复查原位置，再将果串送至果篮。 / YOLO detects bunches, an Orbbec depth camera supplies range, and hand–eye calibration maps targets into arm coordinates. The system checks the original location after grasping and moves the bunch to the basket.</li>
<li><strong>室内验证 / Indoor trials</strong><br>已在模拟葡萄架上完成单串视觉抓取，并实现多点采摘、抓后复检和返航流程；每个点最多执行三轮检测与抓取。 / Vision-guided picking of an artificial bunch has been demonstrated, alongside multi-stop picking, post-grasp checks and return-to-base routines.</li>
</ul>

<div class="project-gallery">
<figure><img src="{{ '/assets/img/projects/grasper/gripper.jpg' | relative_url }}" alt="机械臂夹持模拟果串 / Arm holding an artificial grape bunch" loading="lazy"><figcaption>夹爪夹持模拟果串 / Gripper holding a mock grape bunch</figcaption></figure>
<figure><img src="{{ '/assets/img/projects/grasper/dashboard.jpg' | relative_url }}" alt="机器人地图、相机画面与采摘进度界面 / Map, camera feed and picking progress dashboard" loading="lazy"><figcaption>地图、实时画面与任务进度 / Map, live feed and task progress</figcaption></figure>
</div>

## 后续方向 / Next steps

网页端可汇总多台机器人状态。后续工作包括分区采摘、共享狭窄通道的错峰通行，以及未完成任务的接替。

The web dashboard can display multiple robots. Planned work includes row assignments, shared-aisle scheduling and task handover.

<p class="project-team"><strong>团队 / Team:</strong> 徐畅（项目负责人）；张朴泽、李耀鸿、杜宇轩、任师锐、杜俊哲。 / Xu Chang (project lead); Zhang Puze, Li Yaohong, Du Yuxuan, Ren Shirui and Du Junzhe.</p>

</div>
