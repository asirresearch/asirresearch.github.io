---
layout: page
title: INS2D — 2D Visual Line-Spacing Inspection
description: A C++, Qt and OpenCV module for repeatable image-based line-spacing inspection.
img: assets/img/projects/ins2d/inspection-ui.png
importance: 1
category: INSxD
---

**二维视觉线间距检测 / 2D visual inspection of line spacing**

INS2D 是 INSxD 系统的二维检测模块，使用 C++、Qt 和 OpenCV。操作员在工件图像上框选两条近似竖直的边缘，系统跟踪其横向间距，并显示相对参考值的偏差。

INS2D is the 2D inspection module of INSxD, built with C++, Qt and OpenCV. An operator selects two near-vertical edges in a workpiece image; the system tracks their horizontal spacing and reports its deviation from a reference.

![INS2D 任务列表、工件画面和检测区域 / INS2D task list, workpiece view and inspection region]({{ '/assets/img/projects/ins2d/inspection-ui.png' | relative_url }})

### 检测流程 / Inspection workflow

1. 导入 PNG、JPG 或 BMP 图片设置感兴趣区域（ROI），或使用工业相机当前帧。 / Define a region of interest (ROI) on a PNG, JPG or BMP image, or use the current industrial-camera frame.
2. 将 ROI 映射到图像后灰度化并用 Canny 提取边缘；保留至少 30 个点的外轮廓，并用 OpenCV `fitLine` 拟合直线。 / Map and greyscale the ROI, extract edges with Canny, keep outer contours with at least 30 points and fit lines with OpenCV `fitLine`.
3. 按拟合线参考点的横坐标排序，以最左和最右参考点的横坐标差计算间距。 / Sort fitted lines by reference-point x-coordinate and calculate spacing from the leftmost and rightmost points.
4. 用红绿线标注边缘，并在表格和趋势图中记录测量值与偏差；任务保存为 JSON，并可另存带 ROI 标记的 PNG。 / Mark edges with red and green lines, record readings and deviations in a table and trend plot, and save tasks as JSON with an optional ROI-marked PNG.

![工件及其检测 ROI / Workpiece and its inspection ROI]({{ '/assets/img/projects/ins2d/backlit-part.png' | relative_url }})

**当前测量限制 / Current measurement limitation:** 在线工具使用固定的 **925 px** 参考值，读数单位为像素，尚未换算为毫米。例如 928 px 对应 `+3 px` 偏差。另一组轴件、锥形件和圆环实验以毫米记录，不能直接据此推断在线像素测量的精度。

The live tool uses a fixed **925 px** reference and reports pixels; conversion to millimetres has not been implemented. A reading of 928 px is a `+3 px` deviation. Separate shaft, tapered-part and ring experiments are recorded in millimetres and do not establish the accuracy of the live pixel measurement.

![圆柱轴件重复测量示例 / Repeated measurements for cylindrical shafts]({{ '/assets/img/projects/ins2d/shaft-readings.png' | relative_url }})

**团队 / Team:** 参与人员信息待补充。 / Team details pending.
