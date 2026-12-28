---
layout: page
title: APORTRAIT — Editable 3D Portraits
description: Turn a portrait capture into an editable 3D character for virtual studios.
img: assets/img/projects/aportrait/head-model.jpg
importance: 1
category: ERHUG
---

**可编辑三维数字人 / Editable 3D avatars**

APORTRAIT 将一次人像采集转化为可编辑的三维头模，让创作者在虚拟影棚中调整妆容、发型、视线与布光，而无需为每种效果重新拍摄。

APORTRAIT turns a portrait capture into an editable 3D head model. Creators can adjust makeup, hair, gaze and lighting in a virtual studio without repeating a photo shoot for every look.

![从人像采集到数字人资产导出的流程 / Workflow from portrait capture to avatar export]({{ '/assets/img/projects/aportrait/workflow.jpg' | relative_url }})

### 项目工作 / Project work

- **采集与核验 / Capture and verification:** 集成 Orbbec Gemini 2 彩色与深度采集，并联调证件读取、人脸比对和活体检测流程。 / Integrated colour and depth capture with an Orbbec Gemini 2, alongside ID reading, face matching and liveness checks.
- **三维重建 / 3D reconstruction:** 使用 HiFi3Dface RGB 分支重建了 **57 个拓扑一致的头模**，用于比较表情、眨眼和视线变化时的面部衔接。 / Reconstructed **57 heads with consistent mesh topology** using the RGB branch of HiFi3Dface, enabling comparisons of facial seams during expressions, blinks and gaze changes.
- **外观与交互 / Appearance and interaction:** 妆效叠加在 UV 纹理上，不改变面部几何；离线原型支持头部姿态和捏合手势输入。 / Makeup is applied to UV textures without changing facial geometry; an offline prototype responds to head pose and pinch gestures.

![重建头模 / Reconstructed 3D head]({{ '/assets/img/projects/aportrait/head-model.jpg' | relative_url }})

影棚样例可切换视角、发型和妆效。团队计划进一步统一网格、纹理、部件和基础表情动画的导出规范，并探索语音、表情与视线输入。

Studio examples show different views, hairstyles and makeup. Planned work includes a common export format for meshes, textures, components and basic facial animation, as well as voice, expression and gaze inputs.

![虚拟影棚布光与人像预览 / Virtual studio lighting and portrait preview]({{ '/assets/img/projects/aportrait/lighting.jpg' | relative_url }})

**团队 / Team:** 任常嘉（重建与装配）、孙若涵（界面与影棚预览）、周洁（资产来源和授权记录）。 / Ren Changjia (reconstruction and rigging), Sun Ruohan (interface and studio preview), and Zhou Jie (asset provenance and permissions).
