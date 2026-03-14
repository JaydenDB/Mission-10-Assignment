using Microsoft.EntityFrameworkCore;
using BowlingLeagueAPI.Models;

namespace BowlingLeagueAPI.Data;

public class BowlingLeagueContext : DbContext
{
    public BowlingLeagueContext(DbContextOptions<BowlingLeagueContext> options) : base(options) { }

    public DbSet<Bowler> Bowlers { get; set; }
    public DbSet<Team> Teams { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Configure Bowler entity mapping to database table
        modelBuilder.Entity<Bowler>(entity =>
        {
            entity.ToTable("Bowlers");
            entity.HasKey(e => e.BowlerID);
            
            // Configure relationship with Team entity
            entity.HasOne(d => d.Team)
                .WithMany()
                .HasForeignKey(d => d.TeamID)
                .OnDelete(DeleteBehavior.SetNull);
        });

        // Configure Team entity mapping to database table
        modelBuilder.Entity<Team>(entity =>
        {
            entity.ToTable("Teams");
            entity.HasKey(e => e.TeamID);
        });
    }
}
