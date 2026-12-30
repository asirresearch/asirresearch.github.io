---
layout: page
title: 3DRM — Active View Planning and Full-Surface 3D Reconstruction
description: A tabletop robot arm plans camera views and reorients objects to reconstruct hidden surfaces.
img: assets/img/projects/3drm/system.png
importance: 1
category: ERHUG
project_showcase: true
---

<div class="project-detail" markdown="1">

<div class="project-hero">
<div>
<p class="project-eyebrow">3DRM · Embodied robotics</p>
<p class="project-intro-zh">桌面雕像转过一圈，底面仍贴着桌面而不可见。3DRM 根据当前点云规划腕部相机的下一视角；若单靠移动相机无法补足盲区，机械臂会抓起并转动物体，再将多姿态观测合并为完整模型。</p>
<p class="project-intro-en">A tabletop object can remain partly hidden even after a full turn. 3DRM plans the wrist camera’s next view from the point cloud and, when camera motion alone cannot expose a surface, grasps and reorients the object before combining the observations.</p>
</div>
<figure class="project-hero__image">
<img src="{{ '/assets/img/projects/3drm/system.png' | relative_url }}" alt="3DRM 机械臂主动视角规划与三维重建系统 / 3DRM active view-planning and 3D reconstruction system" loading="eager">
</figure>
</div>

<section class="project-video" aria-labelledby="project-video-title">
<h2 id="project-video-title">视频演示 / Video demonstration</h2>
<div class="project-video__frame">
<iframe src="https://player.bilibili.com/player.html?bvid=BV1Vt26zuEkH&page=1" title="3DRM project demonstration on Bilibili" loading="lazy" allowfullscreen></iframe>
</div>
</section>

## 项目工作 / Project work

<ul class="project-facts">
<li><strong>主动选择视角 / Active view planning</strong><br>深度帧生成点云，系统从已观测表面的边界估计信息缺口。强化学习策略结合边界特征与相机历史位姿，选择下一最佳视角（NBV），减少重复观测。 / Depth frames form a point cloud. Boundaries of observed surfaces suggest where information is missing. A reinforcement-learning policy uses boundary features and camera-pose history to select the next best view (NBV) and reduce redundant captures.</li>
<li><strong>机械臂运动与物体抓转 / Arm motion and object reorientation</strong><br>动作会经过逆运动学、关节限位和桌面碰撞检查筛选。当目标表面无法从当前朝向观察时，机械臂抓起并转动物体，再继续扫描。 / Candidate motions are checked against inverse kinematics, joint limits and tabletop collisions. When a surface cannot be seen in the current orientation, the arm grasps and turns the object before scanning again.</li>
<li><strong>多视角重建 / Multi-view reconstruction</strong><br>软件分离目标并校正相机位姿，以正立模型为参照对齐翻面后的数据，再使用深度约束的三维高斯泼溅（3DGS）重建细节。 / The software isolates the object and refines camera poses. It aligns reoriented scans to the upright model and uses depth-constrained 3D Gaussian splatting (3DGS) to reconstruct detail.</li>
</ul>

<div class="project-gallery">
<figure><img src="{{ '/assets/img/projects/3drm/observe.jpg' | relative_url }}" alt="机械臂腕部相机观察正立雕像 / Wrist camera observing an upright bust" loading="lazy"><figcaption>先从正立姿态收集表面观测 / Collecting views with the object upright</figcaption></figure>
<figure><img src="{{ '/assets/img/projects/3drm/reorient.jpg' | relative_url }}" alt="夹爪将雕像提起并改变朝向 / Gripper lifting and reorienting a bust" loading="lazy"><figcaption>抓起物体以暴露原先遮挡的表面 / Reorienting the object to expose hidden surfaces</figcaption></figure>
<figure><img src="{{ '/assets/img/projects/3drm/sparse-views.png' | relative_url }}" alt="不同视角数量下的三维重建质量比较 / Reconstruction quality with different numbers of views" loading="lazy"><figcaption>稀疏视角重建质量比较 / Reconstruction quality with sparse views</figcaption></figure>
<figure><img src="{{ '/assets/img/projects/3drm/render-comparison.png' | relative_url }}" alt="留出真实图像、前景渲染与完整渲染比较 / Held-out image, foreground rendering and full rendering comparison" loading="lazy"><figcaption>留出视角的真实图像与渲染结果 / Held-out view and rendered results</figcaption></figure>
</div>

## 实验结果 / Experimental results

团队报告，B601-RS 真机前 12 帧表面覆盖率为 **87.5%**，基线为 72.4%，高出 15.1 个百分点。另一个包含 6 个留出视角的底面实验中，精修使底面渲染 PSNR 提高 4.0–8.6 dB。稀疏视角实验使用 4、6、9 个视角时，PSNR 分别为 31.23、33.86、36.52 dB；这些新视角渲染指标与表面覆盖率是不同评估。

The team reports **87.5%** surface coverage in the first 12 hardware frames on the B601-RS, 15.1 percentage points above a 72.4% baseline. In a separate underside evaluation with six held-out views, refinement improved rendered PSNR by 4.0–8.6 dB. A sparse-view experiment reached 31.23, 33.86 and 36.52 dB with 4, 6 and 9 views, respectively. These novel-view rendering results are separate from the coverage measurement.

## 团队 / Team

项目成员：张家建、杜景磊、罗学进。

Team members: Zhang Jiajian, Du Jinglei and Luo Xuejin.

</div>
