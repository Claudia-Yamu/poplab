# PopLab Architecture

## Overview

PopLab is a Popping training system.

The core idea:

Movement is not the goal.

Ability development is the goal.


## System Flow


User Skill Profile

        ↓

Training Goal Selection

        ↓

Exercise Knowledge Base

        ↓

Exercise Variant Generator

        ↓

Daily Training

        ↓

Training History

        ↓

Skill Evaluation



## Core Modules


### Movement

Physical movement library.

Examples:

- Hit
- Fresno
- Wave
- Twist
- Old Man


### Exercise

Training method based on movement.

Example:

Fresno + Direction Control


### Training

Generated daily task.

Example:


Movement:
Fresno


Goal:
Direction


Directions:
→ ↘ ↓ ←


Rhythm:
1 Beat


BPM:
70


Duration:
12 min



## Data Flow


types

↓

data

↓

engine

↓

hooks

↓

components



## Current Version

PopLab v0.3.1