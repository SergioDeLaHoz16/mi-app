#!/bin/bash
cd /home/ec2-user/mi-app
sudo npm run start > app.log 2>&1 &
