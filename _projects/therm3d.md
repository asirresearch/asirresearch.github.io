---
layout: page
title: Therm3D — 3D Thermal Inspection of Power Equipment
description: Align visible, infrared and LiDAR data to inspect heat patterns on individual power assets.
img: assets/img/projects/therm3d/selection.jpg
importance: 1
category: ENVxD
project_showcase: true
---

<div class="project-detail" markdown="1">

<div class="project-hero">
<div>
<p class="project-eyebrow">Therm3D · Multimodal sensing</p>
<p class="project-intro-zh">变电站设备外形相近，热图上的亮点需要准确对应到具体设备。Therm3D 将可见光、红外图像和激光点云结合，用于设备识别、热区分析和三维定位，帮助运维人员对照图像、温度记录与模型复查发热部位。</p>
<p class="project-intro-en">When equipment looks alike in a substation, a thermal hotspot must be associated with the right unit. Therm3D combines visible and infrared images with LiDAR point clouds to identify equipment, analyse warm regions and place them in 3D for inspection.</p>
</div>
<figure class="project-hero__image">
<img src="{{ '/assets/img/projects/therm3d/selection.jpg' | relative_url }}" alt="选中设备与对应检测读数同步高亮 / Selected equipment and its inspection reading highlighted together" loading="eager">
</figure>
</div>

<section class="project-video" aria-labelledby="project-video-title">
<h2 id="project-video-title">视频演示 / Video demonstration</h2>
<div class="project-video__frame">
<iframe src="https://player.bilibili.com/player.html?bvid=BV1t12kzvEL9&page=1" title="Therm3D project demonstration on Bilibili" loading="lazy" allowfullscreen></iframe>
</div>
</section>

## 项目工作 / Project work

<ul class="project-facts">
<li><strong>多传感数据采集与浏览 / Multimodal capture and review</strong><br>样机按任务保存可见光图像、红外热图和点云。采集软件连接设备、调节曝光并连续记录；解析软件并排显示两类图像、单帧点云与 FAST-LIO2 累积地图，供回放和查看检测结果。 / The prototype stores visible images, infrared frames and point clouds by task. Capture software connects sensors, adjusts exposure and records data; the analysis application displays both image streams, a frame-level point cloud and the accumulated FAST-LIO2 map for review.</li>
<li><strong>设备识别与热区分割 / Equipment detection and thermal segmentation</strong><br>系统对齐可见光与红外图像，以 YOLOv8 定位设备，再用超像素细化热区。团队报告的设备检测 mAP@0.5 为 <strong>86.1%</strong>；热区分割相对人工标注的 IoU 为 <strong>0.9096</strong>，Dice 系数为 <strong>0.9526</strong>。 / The system aligns visible and infrared images, detects equipment with YOLOv8 and refines warm regions using superpixels. The team reports **86.1% mAP@0.5** for equipment detection, with thermal-segmentation IoU of **0.9096** and Dice score of **0.9526** against manual labels.</li>
<li><strong>三维热模型与硬件方向 / 3D thermal models and hardware plans</strong><br>团队已制作可旋转的典型设备三维热模型。下一代平台选用双光谱测温相机、Livox MID-360 激光雷达和 RK3588 触控终端；同步板仍在研制，联合标定与站级热分布映射尚待验证。 / Rotatable 3D thermal models have been produced for representative equipment. The next platform is planned around a dual-spectrum thermal camera, Livox MID-360 LiDAR and RK3588 touchscreen. A synchronisation board is still in development; joint calibration and site-wide thermal mapping remain to be validated.</li>
</ul>

<div class="project-gallery">
<figure><img src="{{ '/assets/img/projects/therm3d/fusion.jpg' | relative_url }}" alt="热图与可见光场景对齐叠加 / Thermal image aligned with a visible-light scene" loading="lazy"><figcaption>可见光与热成像对齐 / Visible and thermal image alignment</figcaption></figure>
<figure><img src="{{ '/assets/img/projects/therm3d/wind.jpg' | relative_url }}" alt="有风和无风条件下的红外温度对比 / Infrared readings in windy and still-air conditions" loading="lazy"><figcaption>风速补偿单点测试对照 / Single-point wind-compensation test</figcaption></figure>
<figure><img src="{{ '/assets/img/projects/therm3d/thermal-view.jpg' | relative_url }}" alt="浏览三维模型表面热分布的交互界面 / Interactive view of thermal distribution on a 3D model" loading="lazy"><figcaption>三维模型表面的热分布 / Thermal distribution on the 3D model</figcaption></figure>
</div>

## 测试说明 / Evaluation notes

在图示的单个测试点，风速 6 m/s 时读数由 27.9 °C 补偿至 48.7 °C，与无风参考值 47.2 °C 相差 1.5 °C。该结果只适用于这个测试点，不代表整机或全站测温误差。

At the illustrated test point, a 6 m/s wind compensation adjusted the reading from 27.9 °C to 48.7 °C, 1.5 °C from the 47.2 °C still-air reference. This result applies only to that point and does not establish device-wide or site-wide temperature accuracy.

## 团队 / Team

杨甜蕊负责系统开发与集成；徐睿哲负责雷达和相机同步板；周海洋负责传感器支架与外壳；杨舒宇负责 3DGS 与热映射；邱诗慧负责图像增强算法验证；周杉杉负责数据整理、标注和模型训练。

Yang Tianrui leads system development and integration; Xu Ruizhe develops the LiDAR–camera timing board; Zhou Haiyang designs sensor mounts and the enclosure; Yang Shuyu works on 3D Gaussian splatting and thermal mapping; Qiu Shihui tests image-enhancement algorithms; Zhou Shanshan prepares datasets, annotations and model training.

</div>
