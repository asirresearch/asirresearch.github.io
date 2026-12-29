---
layout: page
title: INS2D — 2D Visual Line-Spacing Inspection
description: A C++, Qt and OpenCV module for repeatable image-based line-spacing inspection.
img: assets/img/projects/ins2d/inspection-ui.png
importance: 1
category: INSxD
project_showcase: true
---

<div class="project-detail" markdown="1">

<div class="project-hero">
<div>
<p class="project-eyebrow">INS2D · Machine vision</p>
<p class="project-intro-zh">基于 C++、Qt 和 OpenCV 的二维视觉检测模块。框选工件上的两条边缘，即可跟踪线间距并查看测量偏差。</p>
<p class="project-intro-en">A C++, Qt and OpenCV inspection module. Select two workpiece edges to track their spacing and review measurement deviations.</p>
</div>
<figure class="project-hero__image">
<img src="{{ '/assets/img/projects/ins2d/inspection-ui.png' | relative_url }}" alt="INS2D 任务列表、工件画面和检测区域 / INS2D task list, workpiece view and inspection region" loading="eager">
</figure>
</div>

## 检测流程 / Inspection workflow

<ul class="project-facts">
<li><strong>设置任务 / Configure a task</strong><br>导入 PNG、JPG 或 BMP 图片设置感兴趣区域（ROI），或使用工业相机当前帧。 / Define an ROI on a PNG, JPG or BMP image, or use the current industrial-camera frame.</li>
<li><strong>提取边缘 / Detect edges</strong><br>将 ROI 映射到图像后灰度化并用 Canny 提取边缘；保留至少 30 个点的外轮廓，并用 OpenCV <code>fitLine</code> 拟合直线。 / Greyscale the ROI, extract edges with Canny, keep contours with at least 30 points and fit lines with OpenCV <code>fitLine</code>.</li>
<li><strong>计算间距 / Calculate spacing</strong><br>按拟合线参考点的横坐标排序，以最左和最右参考点的横坐标差计算间距。 / Sort fitted lines by reference-point x-coordinate and calculate spacing from the leftmost and rightmost points.</li>
<li><strong>查看与保存 / Review and save</strong><br>红绿线标注边缘，表格和趋势图记录测量值与偏差；任务保存为 JSON，并可另存带 ROI 标记的 PNG。 / Red and green lines mark edges; tables and trend plots record readings and deviations. Tasks can be saved as JSON with an ROI-marked PNG.</li>
</ul>

<div class="project-gallery">
<figure><img src="{{ '/assets/img/projects/ins2d/backlit-part.png' | relative_url }}" alt="背光工件及检测 ROI / Backlit workpiece and inspection ROI" loading="lazy"><figcaption>背光工件上的检测选区 / Inspection region on a backlit workpiece</figcaption></figure>
<figure><img src="{{ '/assets/img/projects/ins2d/shaft-readings.png' | relative_url }}" alt="圆柱轴件重复测量示例 / Repeated measurements for cylindrical shafts" loading="lazy"><figcaption>五种轴径的重复测量示例 / Repeated readings across five shaft diameters</figcaption></figure>
</div>

## 测量范围 / Measurement scope

在线工具使用固定的 **925 px** 参考值，读数单位为像素，尚未换算为毫米。例如 928 px 对应 `+3 px` 偏差。另一组轴件、锥形件和圆环实验以毫米记录，不能直接据此推断在线像素测量的精度。

The live tool uses a fixed **925 px** reference and reports pixels; conversion to millimetres has not been implemented. A reading of 928 px is a `+3 px` deviation. Separate experiments in millimetres do not establish the accuracy of the live pixel measurement.

<p class="project-team"><strong>团队 / Team:</strong> 参与人员信息待补充。 / Team details pending.</p>

</div>
