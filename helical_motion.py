import numpy as np
import math as m

#input for calculation
charge = float(input("Q = "))
mass = float(input("M = "))
magnetic_field = float(input("B = "))
initial_velocity = float(input("V ="))
angle_from_x = float(input("Angle from x axis = ")) #angle from the x axis
dt = float(input("dt = "))
total_time = float(input("Total simulation Time = "))

simulate_time = 0

vx = initial_velocity*m.cos(m.radians(angle_from_x))
vy = initial_velocity*m.sin(m.radians(angle_from_x))
vz = 0
x=0
y=0
z=0

x_pos = []
y_pos = []
z_pos= []
vx_arr= []
vy_arr = []
vz_arr = []
kinetic_energy = []
time_stamp = []



omega = (charge*magnetic_field)/mass

while(simulate_time <= total_time):
    ax = 0
    ay = (charge/mass)*vz*magnetic_field
    az = -(charge/mass)*vy*magnetic_field
    
    vx += ax*dt
    vy += ay*dt
    vz += az*dt
    
    x += vx*dt
    y += vy*dt
    z += vz*dt
    
    print(f"The particle is at X = {x:.3f} Y = {y:.3f} Z = {z:.3f} at {simulate_time:.3f}s")
    
    x_pos.append(x)
    y_pos.append(y)
    z_pos.append(z)
    vx_arr.append(vx)
    vy_arr.append(vy)
    vz_arr.append(vz)
    kinetic_energy.append((vx**2+vy**2+vz**2)/2)
    time_stamp.append(simulate_time)
    
    simulate_time += dt

    





