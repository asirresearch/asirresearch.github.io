---
layout: page
title: E3D — Multimodal 3D Environmental Sensing
description: Survey urban spaces with a quadruped and handheld scanner, linking 3D maps with environmental data.
img: assets/img/projects/e3d/d1-edu.webp
importance: 1
category: ENVxD
project_showcase: true
---

<div class="project-detail" markdown="1">

<div class="project-hero">
<div>
<p class="project-eyebrow">E3D · Field robotics</p>
<p class="project-intro-zh">E3D 探索由四足机器人重复巡检、手持扫描仪局部复测的协同建图方式，将点云、影像、绿视率与环境读数关联到路线位置。证据不足时保留旧图并标记疑点，待复测后再判断是否更新。</p>
<p class="project-intro-en">E3D explores collaborative mapping with repeat quadruped surveys and targeted handheld scans. Point clouds, images, vegetation and environmental readings are linked to route locations; uncertain changes are flagged for review rather than immediately applied.</p>
</div>
<figure class="project-hero__image">
<img src="{{ '/assets/img/projects/e3d/d1-edu.webp' | relative_url }}" alt="搭载感知设备的 D1 EDU 四足机器人 / D1 EDU quadruped carrying sensing equipment" loading="eager">
</figure>
</div>

<section class="project-video" aria-labelledby="project-video-title">
<h2 id="project-video-title">视频演示 / Video demonstration</h2>
<div class="project-video__frame">
<iframe src="https://player.bilibili.com/player.html?bvid=BV1YQ2rzrEKA&page=1" title="E3D project demonstration on Bilibili" loading="lazy" allowfullscreen></iframe>
</div>
</section>

## 项目工作 / Project work

<ul class="project-facts">
<li><strong>机载感知与巡检 / Onboard sensing and surveys</strong><br>D1 EDU 搭载 Jetson Orin Nano Super、Livox MID-360S 激光雷达和 Gemini 336L 深度相机。FAST-LIO2 使用激光与惯性数据估计轨迹；机载控制台用于导航、急停和采集，Web 平台用于管理任务及查询记录。 / The D1 EDU carries a Jetson Orin Nano Super, Livox MID-360S LiDAR and Gemini 336L depth camera. FAST-LIO2 estimates trajectories from LiDAR and inertial data. An onboard console handles navigation, emergency stops and capture; a web platform manages tasks and records.</li>
<li><strong>导航与先验地图 / Navigation and prior maps</strong><br>已在实机开展 Nav2 二维导航和 CMU 三维导航测试，并验证载入既有地图后的定位。针对密集障碍的近期修改只在隔离运动输出的条件下联调，仍需实走复测；从手持端制作的地图出发完成巡检也有待验证。 / Nav2 2D and CMU 3D navigation have been tested on the robot, as has localisation against a prior map. Recent dense-obstacle changes were integrated with motion disabled and still need a walking trial. Surveys using a map made by the handheld unit also remain to be tested.</li>
<li><strong>环境数据与位置关联 / Geotagged environmental data</strong><br>任务记录支持按位置回查和导出。环境读数与定位按时间匹配，允许的最大时间差为 10 秒。 / Survey records can be queried by location and exported. Environmental readings are matched to position with a maximum time difference of 10 seconds.</li>
<li><strong>手持扫描与地图更新 / Handheld scanning and map updates</strong><br>手持方案选用 RoboSense AIRY 激光雷达和双全局快门相机；目前已完成雷达单机连接与点云查看。同步采集、离线彩色重建和机器人复用手持地图仍是后续工作。 / The handheld design pairs a RoboSense AIRY LiDAR with two global-shutter cameras. The standalone LiDAR has been connected and its point cloud inspected. Synchronized capture, offline colour reconstruction and reuse of the handheld map by the robot remain future work.</li>
</ul>

<div class="project-gallery">
<figure><img src="{{ '/assets/img/projects/e3d/architecture.png' | relative_url }}" alt="四足巡检、手持补扫与地图协同更新架构 / Architecture for quadruped surveys, handheld scans and map updates" loading="lazy"><figcaption>四足巡检与手持复测方案 / Quadruped surveys and handheld rechecks</figcaption></figure>
<figure><img src="{{ '/assets/img/projects/e3d/field.png' | relative_url }}" alt="操作员在道路上遥控四足机器人进行现场测试 / Operator remotely guiding the quadruped during a field test" loading="lazy"><figcaption>现场移动与采集测试 / Field mobility and data-capture test</figcaption></figure>
<figure><img src="{{ '/assets/img/projects/e3d/q1-route.png' | relative_url }}" alt="q1 巡测任务历史路线与定位点 / Recorded route and position count for survey task q1" loading="lazy"><figcaption>q1 任务记录路线；记录距离不代表自主行走里程 / Recorded q1 route; the distance does not establish autonomous travel</figcaption></figure>
<figure><img src="{{ '/assets/img/projects/e3d/gvi-summary.png' | relative_url }}" alt="巡测任务绿视率读数摘要 / Green View Index summary for a survey task" loading="lazy"><figcaption>任务中的绿视率读数摘要 / Green View Index readings from a survey task</figcaption></figure>
</div>

## 一次巡测记录 / A recorded survey

2026 年 10 月 11 日的 q1 任务在 10 分 19 秒内记录了 619 个定位点，轨迹约 436 米。该距离描述巡测记录范围，不能据此推断机器人自主行走的里程。该任务匹配到 615 个绿视率样本，平均值为 19.57%；另有 234 个温度、湿度和 PM10 样本。样本统计描述这次记录，不代表其他地点或时段的环境水平。

On 11 October 2026, task q1 logged 619 positions over 10 minutes 19 seconds along a route of about 436 m. This describes the recorded survey, not autonomous distance travelled. The task matched 615 Green View Index samples, averaging 19.57%, and 234 samples each for temperature, humidity and PM10. These figures describe this recording only.

## 后续验证 / Next steps

团队计划用稳定墙角或立柱对齐重复扫描，并保留独立表面检查配准误差。自主巡检、避障和手持地图复用也需进一步实机验证。只有确认目标区域存在持续变化后，才将复测结果用于地图更新。

The team plans to align repeat scans against stable corners or columns and use separate surfaces to check registration error. Autonomous surveys, obstacle avoidance and reuse of handheld maps still require hardware validation. Map updates are intended only after a persistent local change is confirmed by repeat observations.

<p class="project-team"><strong>团队 / Team:</strong> 汪寅、黄俊志、张思焱、周进翔；原项目名单还包括刘莹莉、肖梦茹、董庆国、梁珍妮、邢诏怡、孙雅。 / Wang Yin, Huang Junzhi, Zhang Siyan and Zhou Jinxiang; the original roster also lists Liu Yingli, Xiao Mengru, Dong Qingguo, Liang Zhenni, Xing Zhaoyi and Sun Ya.</p>

</div>
