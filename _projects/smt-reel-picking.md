---
layout: page
title: SMT Reel Picking — Vision-guided Robotic Arm
description: A wrist-camera-guided arm picks closely spaced SMT reels and stacks them flat.
img: assets/img/projects/smt-reel-picking/reel-pick.jpg
importance: 1
category: ERHUG
project_showcase: true
---

<div class="project-detail" markdown="1">

<div class="project-hero">
<div>
<p class="project-eyebrow">SMT Reel Picking · Embodied robotics</p>
<p class="project-intro-zh">四个料盘竖在一排，相邻盘面之间只留了 25–35 毫米。桌面六轴机械臂先取出外侧料盘，翻转 90° 后平放；每放好一盘，腕部相机重新扫描，寻找下一处夹爪能够进入的间隙。</p>
<p class="project-intro-en">Four reels stand just 25–35 mm apart. A tabletop six-axis arm starts with the accessible reel at the end of the row, turns it 90° and lays it flat. After each placement, a wrist camera scans again for a gap wide enough for the gripper.</p>
</div>
<figure class="project-hero__image">
<img src="{{ '/assets/img/projects/smt-reel-picking/reel-pick.jpg' | relative_url }}" alt="机械臂从一排料盘中提起黑色镂空料盘 / The arm lifting a black open-spoke reel from a row" loading="eager">
</figure>
</div>

<section class="project-video" aria-labelledby="project-video-title">
<h2 id="project-video-title">实机演示 / Hardware demonstration</h2>
<div class="project-video__frame">
<video controls preload="metadata" poster="{{ '/assets/img/projects/smt-reel-picking/reel-pick.jpg' | relative_url }}">
<source src="{{ '/assets/video/projects/smt-reel-picking/reel-stacking.mp4' | relative_url }}" type="video/mp4">
<track kind="captions" src="{{ '/assets/video/projects/smt-reel-picking/reel-stacking.zh-en.vtt' | relative_url }}" srclang="zh" label="中文与 English">
您的浏览器不支持 HTML 视频。 / Your browser does not support HTML video.
</video>
</div>
<p>四盘连续抓取并叠放，用时 151.4 秒。演示为无声原速视频，包含每次重新观察前的等待。<a href="{{ '/assets/video/projects/smt-reel-picking/reel-stacking.zh-en.vtt' | relative_url }}">字幕文件 / Captions (WebVTT)</a></p>
</section>

<section class="project-video" aria-labelledby="project-bilibili-title">
<h2 id="project-bilibili-title">Bilibili 演示 / Bilibili demonstration</h2>
<div class="project-video__frame">
<iframe src="https://player.bilibili.com/player.html?bvid=BV1tL2UzJEHX&amp;page=1" title="SMT reel-picking robotic arm demonstration on Bilibili" loading="lazy" allowfullscreen></iframe>
</div>
</section>

## 项目工作 / Project work

<ul class="project-facts">
<li><strong>料盘识别与空座排除 / Reel detection and empty-cradle rejection</strong><br>系统结合图像轮廓和深度数据拟合料盘两侧圆形边缘，以桌面位置、盘心高度、偏航角和宽度描述料盘；再检查朝向相机的前上方是否存在真实盘缘，排除空座并通过第二轮拟合减小邻盘干扰。 / Image contours and depth measurements are used to fit both circular flanges. Table position, center height, yaw and width describe each reel. A check for a real rim in the upper front quadrant rejects empty cradles, and a second fit reduces interference from neighboring reels.</li>
<li><strong>间隙判断与抓取顺序 / Clearance checks and pick order</strong><br>夹爪手指厚 13 mm，规划器在两侧各留 3 mm 余量，并按空间调整张口；原型将 23 mm 设为最小净间距，不足时跳过目标。取走外侧料盘后，系统重新扫描并选择下一目标。 / Each gripper finger is 13 mm thick. The planner leaves 3 mm of clearance on each side and adjusts the jaw opening; the prototype skips targets with less than 23 mm of clear space. It rescans the row after each pick.</li>
<li><strong>抽取、转腕与平叠 / Extraction, wrist rotation and stacking</strong><br>夹爪斜向上抽出料盘，越过邻盘后转腕 90°。放置时保持 25° 倾角，让远端先接触桌面，再放平、松开并水平退出；机械臂回到观察位并停稳后启动下一轮扫描。 / The gripper draws the reel out at an angle and turns the wrist 90° after clearing its neighbors. It holds a 25° tilt so the far edge touches down first, then levels and releases the reel before retracting. A new scan begins after the arm settles at the viewing position.</li>
</ul>

<div class="project-gallery">
<figure><img src="{{ '/assets/img/projects/smt-reel-picking/grasp-geometry.png' | relative_url }}" alt="料盘边缘拟合、夹指间隙和抓取路径示意 / Reel rim fitting, finger clearance and grasp path" loading="lazy"><figcaption>识别料盘、检查夹爪间隙并规划抽取路径 / Detecting reels, checking clearance and planning extraction</figcaption></figure>
<figure><img src="{{ '/assets/img/projects/smt-reel-picking/stacking-sequence.webp' | relative_url }}" alt="机械臂选盘、抓取、转腕并完成码垛的过程 / The arm selecting, grasping, turning and stacking a reel" loading="lazy"><figcaption>从选取到四盘叠放的实机过程 / Hardware sequence from selection to a four-reel stack</figcaption></figure>
<figure><img src="{{ '/assets/img/projects/smt-reel-picking/workcell.webp' | relative_url }}" alt="六轴机械臂、腕部深度相机、夹爪和料盘工位 / Six-axis arm, wrist depth camera, gripper and reel workcell" loading="lazy"><figcaption>reBot Arm B601-DM、Orbbec Gemini 2 深度相机与力控夹爪 / reBot Arm B601-DM, Orbbec Gemini 2 depth camera and force-controlled gripper</figcaption></figure>
<figure><img src="{{ '/assets/img/projects/smt-reel-picking/system-architecture.png' | relative_url }}" alt="料盘感知、抓取规划、运动监测与执行流程 / Reel perception, pick planning, motion monitoring and control" loading="lazy"><figcaption>感知、规划、执行和重新扫描闭环 / Perception, planning, execution and rescanning loop</figcaption></figure>
<figure><img src="{{ '/assets/img/projects/smt-reel-picking/occlusion-test.webp' | relative_url }}" alt="黑色料盘遮挡条件下的定位与计数对比 / Reel localization and counting under occlusion" loading="lazy"><figcaption>二次拟合找回初次拟合漏检的料盘 / Refined fitting recovers reels missed by the initial fit</figcaption></figure>
<figure><img src="{{ '/assets/img/projects/smt-reel-picking/empty-cradles.webp' | relative_url }}" alt="启用前上方盘缘检查后排除空料盘底座 / Empty cradles rejected by checking for a rim in the upper-front region" loading="lazy"><figcaption>前上方盘缘检查减少空座误检 / Upper-front rim check reduces false detections of empty cradles</figcaption></figure>
</div>

## 实验结果 / Experimental results

在相邻净距 25–35 mm 的六轮加速试验中，机械臂处理 24 盘，全部抓取并码垛成功，平均每盘约 37.8 秒。标准速度的一轮试验完成 4/4 盘，平均约 44 秒。净距 50–80 mm 的标准速度试验完成抓取 28/28、码垛 27/28，平均每盘 47–49 秒；其中一盘在夹持参数调优前滑脱。净距缩至 12–19 mm 时，系统跳过全部四盘。

In six faster runs with 25–35 mm gaps, the arm picked and stacked all 24 reels, averaging about 37.8 seconds per reel. One standard-speed run completed 4/4 reels in about 44 seconds each. At 50–80 mm gaps, standard-speed trials picked 28/28 and stacked 27/28, averaging 47–49 seconds per reel; one reel slipped before grip settings were tuned. With gaps reduced to 12–19 mm, the system skipped all four reels.

| 离线指标 / Offline measure              | 结果 / Result                                                                                                                                                                           |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 逐帧计数 / Reel count                   | 65 帧计数均与标注一致，包括两帧极窄间距四盘图像。 / Counts matched annotations in all 65 frames, including two tightly spaced four-reel scenes.                                         |
| 空座误检 / Empty-cradle false positives | 22 帧中的 38 个空座均未被识别为料盘。 / None of the 38 empty cradles across 22 frames was reported as a reel.                                                                           |
| 处理时间 / Processing time              | Intel Core i5-13500H 单线程平均每帧 0.86 秒，四盘场景平均 1.37 秒。 / On one Intel Core i5-13500H thread, processing averaged 0.86 s per frame overall and 1.37 s for four-reel scenes. |
| 静态重复性 / Static repeatability       | 连续 10 帧测量的横向位置和偏航角标准差分别为 0.29 mm 和 0.26°。 / Across 10 frames of a stationary reel, lateral-position and yaw standard deviations were 0.29 mm and 0.26°.           |

## 团队 / Team

河南工业大学电气工程学院具身机械臂研究组。杜景磊（控制科学与工程硕士研究生）负责硬件集成、手眼标定、视觉算法、防碰规划、码垛控制、安全监测、实验评测和论文撰写；王君为项目参与者。

Embodied Robotic Arm Research Group, School of Electrical Engineering, Henan University of Technology. Project lead Du Jinglei, a master's student in Control Science and Engineering, handled hardware integration, wrist-camera calibration, perception, collision avoidance, stacking control, safety monitoring, evaluation and manuscript preparation. Wang Jun is also listed as a project participant.

</div>
