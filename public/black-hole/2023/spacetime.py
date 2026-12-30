import numpy as np
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d import Axes3D

def plot_3d_spacetime_curvature():
    # Create a 3D grid
    x = np.linspace(-2, 2, 100)
    y = np.linspace(-2, 2, 100)
    X, Y = np.meshgrid(x, y)
    Z = np.zeros(X.shape)

    # Simulate a mass (like a star or planet)
    mass_position = np.array([0, 0, 0])  # 3D position of the mass
    for i in range(len(x)):
        for j in range(len(y)):
            # This is a simple model where the Z value (height) is inversely proportional to the distance from the mass
            distance = np.sqrt((X[i, j] - mass_position[0])**2 + (Y[i, j] - mass_position[1])**2)
            Z[i, j] = -1 / (distance + 0.1)  # The 0.1 avoids division by zero at the location of the mass

    # Create a figure and a 3D axis
    fig = plt.figure(figsize=(10, 8))
    ax = fig.add_subplot(111, projection='3d')

    # Plot the surface
    ax.plot_surface(X, Y, Z, cmap='viridis', edgecolor='none', alpha=0.7)

    # Plot the mass
    ax.scatter([mass_position[0]], [mass_position[1]], [mass_position[2]], color='yellow', s=100)

    # Set labels and title
    ax.set_xlabel('X-axis')
    ax.set_ylabel('Y-axis')
    ax.set_zlabel('Z-axis (Spacetime Curvature)')
    ax.set_title('3D Visualization of Spacetime Curvature')

    plt.show()

plot_3d_spacetime_curvature()
