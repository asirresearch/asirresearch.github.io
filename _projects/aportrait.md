---
layout: page
title: APORTRAIT — Editable 3D Portraits
description: Turn a portrait capture into an editable 3D character for virtual studios.
img: assets/img/projects/aportrait/head-model.jpg
importance: 1
category: ERHUG
project_showcase: true
---

<div class="project-detail" markdown="1">

<div class="project-hero">
<div>
<p class="project-eyebrow">APORTRAIT · Digital humans</p>
<p class="project-intro-zh">将一次人像采集转化为可编辑的三维头模，让创作者在虚拟影棚中调整妆容、发型、视线与布光。</p>
<p class="project-intro-en">Turn a portrait capture into an editable 3D head model. Creators can adjust makeup, hair, gaze and lighting in a virtual studio.</p>
</div>
<figure class="project-hero__image">
<img src="{{ '/assets/img/projects/aportrait/head-model.jpg' | relative_url }}" alt="重建头模 / Reconstructed 3D head" loading="eager">
</figure>
</div>

<section class="project-video" aria-labelledby="project-video-title">
<h2 id="project-video-title">视频演示 / Video demonstration</h2>
<div class="project-video__frame">
<iframe src="https://player.bilibili.com/player.html?bvid=BV1xA26zxE9N&page=1" title="APORTRAIT project demonstration on Bilibili" loading="lazy" allowfullscreen></iframe>
</div>
</section>

## 项目工作 / Project work

<ul class="project-facts">
<li><strong>采集与核验 / Capture and verification</strong><br>集成 Orbbec Gemini 2 彩色与深度采集，并联调证件读取、人脸比对和活体检测流程。 / Integrated colour and depth capture with an Orbbec Gemini 2, alongside ID reading, face matching and liveness checks.</li>
<li><strong>三维重建 / 3D reconstruction</strong><br>使用 HiFi3Dface RGB 分支重建了 <strong>57 个拓扑一致的头模</strong>，用于比较表情、眨眼和视线变化时的面部衔接。 / Reconstructed <strong>57 heads with consistent mesh topology</strong> using the RGB branch of HiFi3Dface.</li>
<li><strong>外观与交互 / Appearance and interaction</strong><br>妆效叠加在 UV 纹理上，不改变面部几何；离线原型支持头部姿态和捏合手势输入。 / Makeup is applied to UV textures without changing facial geometry; an offline prototype responds to head pose and pinch gestures.</li>
</ul>

<div class="project-gallery">
<figure><img src="{{ '/assets/img/projects/aportrait/workflow.jpg' | relative_url }}" alt="人像采集、重建与资产导出流程 / Portrait capture, reconstruction and asset export workflow" loading="lazy"><figcaption>人像采集到数字人资产导出的流程 / From portrait capture to avatar export</figcaption></figure>
<figure><img src="{{ '/assets/img/projects/aportrait/lighting.jpg' | relative_url }}" alt="虚拟影棚布光与人像预览 / Virtual studio lighting and portrait preview" loading="lazy"><figcaption>虚拟影棚中的布光与人像预览 / Lighting and portrait preview in the virtual studio</figcaption></figure>
</div>

## 后续方向 / Next steps

团队计划统一网格、纹理、部件和基础表情动画的导出规范，并探索语音、表情与视线输入。

The team plans a common export format for meshes, textures, components and basic facial animation, alongside voice, expression and gaze inputs.

<p class="project-team"><strong>团队 / Team:</strong> 任常嘉（重建与装配）、孙若涵（界面与影棚预览）、周洁（资产来源和授权记录）。 / Ren Changjia (reconstruction and rigging), Sun Ruohan (interface and studio preview), and Zhou Jie (asset provenance and permissions).</p>

</div>
