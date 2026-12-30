#!/usr/bin/env python3
"""用本地 ComfyUI (Z-Image-Turbo NVFP4) 生成改版配图 → docs/public/redesign/*.webp

用法:
  /home/jack/projects/AI-GPT-PPT/.venv/bin/python tools/gen_images.py            # 全部
  ... tools/gen_images.py --only hero,pillars                                     # 指定
  ... tools/gen_images.py --list                                                  # 列清单
"""
import argparse, os, shutil, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(HERE)
OUT = os.path.join(SITE, "docs", "public", "redesign")
RAW = os.path.join(HERE, "_raw")
COMFY_PY = "/home/jack/projects/ComfyUI/.venv/bin/python"
RUNNER = "/home/jack/projects/ComfyUI/run_z_image.py"

STYLE = "数字概念插画，深藏青黑或暖色电影感背景，青蓝色与暖橙色光束，细节精致，画面干净，无任何文字字母数字"

# name: (width, height, prompt)
IMAGES = {
    # ---------- 首屏主视觉 ----------
    "hero": (1536, 1024,
             "画面中央一本打开的巨大发光的书，书页上升起由光点与连线构成的人脑形状的巨大神经网络，书化作星河与数据流向上延伸；四周站着仰望的成年人与孩子剪影，远处城市天际线有微光。"),
    # ---------- 思维重构：焦虑四卡 ----------
    "anx-replace": (1024, 768,
                    "一间冷色调的现代办公室，一排机械臂与发光的自动化屏幕替代了工位，一名上班族背影独自站在空荡的走廊里望向这些机械臂，冷蓝阴影与一处暖橙灯光。"),
    "anx-algo": (1024, 768,
                 "一片黑暗中的巨大发光手机构成门框，一条由无数发光箭头组成的光带牵引着人群剪影前行，人的头顶漂浮着被放大的信息碎片与红心图标，被牵引而不自知。"),
    "anx-forget": (1024, 768,
                   "一个人头侧影，大脑位置却是一块发出冷白光的显示屏幕，屏幕中不断刷过文字般的光条与碎片，左侧的深色书本与笔记正在褪色消散。"),
    "anx-busy": (1024, 768,
                 "一个人在发光的跑步机上不停奔跑，背景是堆积如山的待办方块与时钟，远处另一条安静的小路上有人坐在灯下读书，冷暖对比。"),
    # ---------- 思维重构：七柱模型 ----------
    "pillars": (1024, 1024,
                "七根高大的发光石柱围成一圈，柱子顶端各自发出不同颜色的光，中央悬浮着一颗透明发光的人头与星盘；地面刻着光纹回路，远景是沉静的深蓝星空。"),
    # ---------- AI名人传：时间轴 ----------
    "timeline": (1536, 640,
                 "一条横向延伸的发光时间长河：最左端是机械齿轮与纸带，接着是晶体管与电路板，中段的荧光屏与网络连线，右侧是发光的芯片与星云般的神经网络；光带由冷到暖渐变。"),
    # ---------- 名人墙 10 张（插画化，非写实） ----------
    "fig-turing": (768, 768,
                   "插画化的二十世纪中叶英国数学家半身像，短发，西装领带，目光专注，身前是一台电传打字机与纸带，暖光侧照，背景为深蓝。"),
    "fig-hinton": (768, 768,
                   "插画化的年长学者半身像，灰白头发与胡须，戴眼镜，深色毛衣，双手交叠，神情温和而坚定，身后是发光的神经网络节点图。"),
    "fig-lifeifei": (768, 768,
                     "插画化的东亚女性科学家半身像，长发，浅色西装外套，神情平静自信，身后是飘浮的图像识别方框与光的网格。"),
    "fig-huang": (768, 768,
                  "插画化的东亚男性企业家半身像，黑色皮夹克，短发，笑容爽朗，身后是发光的芯片晶圆与电路光纹。"),
    "fig-lecun": (768, 768,
                  "插画化的中年男学者半身像，深色夹克，短卷发，手拿笔，身后是手写般的公式光纹与神经网络结构。"),
    "fig-hassabis": (768, 768,
                     "插画化的年轻欧洲男性科学家半身像，短发，深色西装，神情沉思，身后是发光的棋局网格与蛋白质折叠的丝带光纹。"),
    "fig-altman": (768, 768,
                   "插画化的年轻男性科技创业者半身像，短发，简约深色上衣，神情专注，身后是巨大的发光对话光圈与几何线条。"),
    "fig-ng": (768, 768,
               "插画化的华裔中年男教授半身像，短发，浅色衬衫，微笑，身后是发光的课程白板与神经网络示意图。"),
    "fig-kaiming": (768, 768,
                    "插画化的青年男研究者半身像，短发，深色连帽衫，神情专注，身后是发光的残差连接层叠结构与像素网格。"),
    "fig-wangxingxing": (768, 768,
                         "插画化的青年男工程师半身像，短发，休闲外套，身后是一台发光的人形机器人轮廓与齿轮光环。"),
    # ---------- 书籍封面（无文字，书名由网页文字叠印） ----------
    "cover-proa": (768, 1024,
                   "一张书籍封面的纯画面：一群不同年代的科学家与工程师剪影并排站在光芒中，脚下是长长的时光道路，头顶是星图与电路交织的天空；构图讲究留白，顶部与底部留出干净区域。"),
    "cover-prob": (768, 1024,
                   "一张书籍封面的纯画面：一颗由七根光柱托举的水晶大脑悬浮在深蓝色海面上，倒映出对称的光柱，中央有柔和的金色光环；构图讲究留白，顶部留出干净区域。"),
    # ---------- 技术场景 5 张 ----------
    "scene-finance": (1024, 768,
                      "一张桌子上的账本与计算器，空中浮现半透明的发光凭证与对账表格线条，一支机械之手正在写入数据，冷青与暖金的数字光流。"),
    "scene-hr": (1024, 768,
                 "一列整齐的简历纸张在空中飘动，其中几张发出暖光并被光框选中，旁边是面试室的门与坐着的两个人剪影，冷蓝与暖金。"),
    "scene-prod": (1024, 768,
                   "工厂生产线上的机械臂，传送带上的零件被扫描光束笼罩，旁边悬浮着半透明的检测方框与热力图，冷青工业光。"),
    "scene-media": (1024, 768,
                    "一部竖屏手机的拍摄界面中延展出无限延伸的故事板与分镜画面，旁边有麦克风与波形光带，一个创作者剪影正在剪辑，暖橙与青蓝。"),
    "scene-image": (1024, 768,
                    "调色板与画笔变成光点，一瓶产品瓶身在空中被光晕环绕并生出多样的光影背景变体，四周漂浮着色卡与光方块，冷暖对比。"),
}


def to_webp(src, dst, max_w=1200, quality=82):
    from PIL import Image
    im = Image.open(src).convert("RGB")
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    im.save(dst, "WEBP", quality=quality, method=6)
    return os.path.getsize(dst)


def gen(name, w, h, prompt):
    full = prompt + STYLE
    cmd = [COMFY_PY, RUNNER, "--prompt", full, "--width", str(w), "--height", str(h),
           "--steps", "8", "--outdir", RAW]
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print(f"[{name}] FAIL {r.stdout[-300:]} {r.stderr[-300:]}")
        return False
    out = None
    for line in r.stdout.splitlines():
        if line.startswith("DONE"):
            out = eval(line.split("->", 1)[1].strip())[0]
    if not out or not os.path.exists(out):
        print(f"[{name}] no output: {r.stdout[-300:]}")
        return False
    dst = os.path.join(OUT, name + ".webp")
    size = to_webp(out, dst)
    os.remove(out)
    print(f"[{name}] ok {size//1024}KB -> {dst}")
    return True


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default="")
    ap.add_argument("--list", action="store_true")
    a = ap.parse_args()
    if a.list:
        for k, (w, h, p) in IMAGES.items():
            print(f"{k:18s} {w}x{h}  {p[:40]}")
        return
    names = [x.strip() for x in a.only.split(",") if x.strip()] or list(IMAGES)
    ok = 0
    for n in names:
        w, h, p = IMAGES[n]
        if gen(n, w, h, p):
            ok += 1
    print(f"done {ok}/{len(names)}")


if __name__ == "__main__":
    main()
