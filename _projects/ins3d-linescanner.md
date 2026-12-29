---
layout: page
title: INSxD·LineScanner — 3D Line-Laser Scanning
description: Reconstruct small-part profiles with calibrated laser triangulation and a rotating turntable.
img: assets/img/projects/ins3d-linescanner/workstation.png
importance: 1
category: INSxD
project_showcase: true
---

<div class="project-detail" markdown="1">

<div class="project-hero">
<div>
<p class="project-eyebrow">INSxD·LineScanner · Machine vision</p>
<p class="project-intro-zh">照片上的暗线可能是反光，也可能是划痕。INSxD·LineScanner 正在搭建小型工件三维线激光扫描平台，让操作者在图像中定位疑点后，对照同一位置的三维截面。桌面扫描原型已完成，二维检测与机械臂扫描仍在规划中。</p>
<p class="project-intro-en">A dark line in a part image may be a reflection or a scratch. INSxD·LineScanner is a desktop 3D laser-scanning platform for checking a suspected feature against a cross-section at the same location. The scanning prototype is built; 2D inspection and robotic scanning remain planned extensions.</p>
</div>
<figure class="project-hero__image">
<img src="{{ '/assets/img/projects/ins3d-linescanner/workstation.png' | relative_url }}" alt="工件、红色线激光与重建点云工作站 / Workstation showing the part, red laser line and reconstructed point cloud" loading="eager">
</figure>
</div>

## 项目工作 / Project work

<ul class="project-facts">
<li><strong>激光三角测量与标定 / Laser triangulation and calibration</strong><br>相机观察激光照射在工件上的亮线；软件将相机视线与已标定的激光平面求交，逐像素恢复三维坐标，一条亮线形成一个截面。已完成相机内参、激光平面和转台旋转轴标定。 / The camera observes a laser stripe on the part. Intersecting each camera ray with the calibrated laser plane recovers 3D points for a cross-section. Camera intrinsics, the laser plane and turntable axis have been calibrated.</li>
<li><strong>采集与点云重建 / Capture and point-cloud reconstruction</strong><br>STM32N6570-DK 将相机画面传到电脑。分度扫描在指定角度暂停以便对比激光开关前后的图像；连续扫描则按转角将各截面拼接到共同坐标系，并可检查滤波前后的细节。 / An STM32N6570-DK board streams camera images to a PC. Indexed scans pause at set angles for laser-on/off comparisons. Continuous scans combine profiles in a shared coordinate frame using the turntable angle, allowing detail to be checked before and after filtering.</li>
<li><strong>缺陷检测与扩展 / Inspection and planned extensions</strong><br>当前重点是重建台阶、圆角和凹槽，同时减少滤波造成的棱边损失。二维开口测量和机械臂扫描属于规划中的扩展；团队计划用已知尺寸标准件评估偏差和重复性。 / The current focus is reconstructing steps, rounded edges and recesses while preserving edges during filtering. 2D opening measurements and robotic scanning are planned extensions. Reference parts of known dimensions are intended for bias and repeatability tests.</li>
</ul>

<div class="project-gallery">
<figure><img src="{{ '/assets/img/projects/ins3d-linescanner/principle.png' | relative_url }}" alt="二维尺寸测量设想与三维激光三角测量原理 / Planned 2D measurement and 3D laser-triangulation principle" loading="lazy"><figcaption>已用三维三角测量与规划中的二维测量 / Implemented 3D triangulation and planned 2D measurement</figcaption></figure>
<figure><img src="{{ '/assets/img/projects/ins3d-linescanner/profiles.png' | relative_url }}" alt="转台扫描中逐步形成的三维截面 / 3D profiles building up during a turntable scan" loading="lazy"><figcaption>连续扫描逐步拼接出工件轮廓 / Profiles combined into a part surface</figcaption></figure>
<figure><img src="{{ '/assets/img/projects/ins3d-linescanner/filtering.png' | relative_url }}" alt="手办点云滤波前后及不同视角比较 / Figurine point cloud before and after filtering from multiple views" loading="lazy"><figcaption>点云滤波与不同方向下的细节检查 / Point-cloud filtering and detail checks from different views</figcaption></figure>
</div>

## 原型测试 / Prototype results

一次约 58 秒的连续扫描得到 1,649 个有效截面和 82,958 个三维点。另一组手办实验从 145,009 个点中保留了 139,716 个。两组数据展示扫描与滤波流程，不代表已完成的标准件精度或重复性评估。

One continuous scan took about 58 seconds and produced 1,649 valid profiles and 82,958 points. A separate figurine test retained 139,716 of 145,009 points. These results demonstrate the scanning and filtering workflow; they are not a completed accuracy or repeatability evaluation on reference parts.

## 团队 / Team

王君负责项目与部分三维功能；曾盈盈负责检测模块；温芳亮负责三维测量；甘学睿负责机械臂调试与手眼标定；董紫怡负责软件与界面；杨睿负责 STM32 采集程序。

Wang Jun leads the team and develops parts of the 3D system; Zeng Yingying works on inspection; Wen Fangliang develops 3D measurement; Gan Xuerui handles robot-arm testing and hand–eye calibration; Dong Ziyi develops the software and interface; Yang Rui develops STM32 capture firmware.

</div>
